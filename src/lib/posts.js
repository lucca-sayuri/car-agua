import { supabase } from './supabaseClient'
import placeholder from '../assets/placeholder.png'

export const POSTS_BUCKET = 'post-images'
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024

function parseTimestamp(value) {
    if (!value) return null
    const normalized = String(value).replace(' ', 'T')
    const timePart = normalized.split('T')[1] ?? ''
    const hasZone = /(Z|[+-]\d{2}(:?\d{2})?)$/.test(timePart)
    const date = new Date(hasZone ? normalized : `${normalized}Z`)
    return Number.isNaN(date.getTime()) ? null : date
}

export function mapPost(row) {
    const date = parseTimestamp(row.data_criacao)
    return {
        id: String(row.id),
        pfp: row.foto_perfil || placeholder,
        name: row.nome_usuario,
        email: row.email_usuario,
        time: date ? date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '',
        date: date ? date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' }) : '',
        text: row.texto_post,
        image: row.foto_post || null,
        // NOVOS CAMPOS
        status: row.status || 'aprovado',       // 'pendente' | 'aprovado' | 'rejeitado'
        tipo: row.tipo || 'relato',             // 'relato' | 'local' | 'protesto' | 'clima' | 'ocorrencia'
        userId: row.user_id || null,
        reportCount: row.report_count ?? 0,
    }
}

// --- LEITURA ---

// Mural público: só posts aprovados (ou todos, se for moderador/admin)
export async function fetchPosts(
    search = '',
    { includeAll = false, currentUserId = null, tipo = '' } = {}
) {
    let query = supabase
        .from('posts')
        .select('*')
        .order('data_criacao', { ascending: false })
        .limit(100)

    // Filtro de status
    if (!includeAll) {
        if (currentUserId) {
            query = query.or(`status.eq.aprovado,user_id.eq.${currentUserId}`)
        } else {
            query = query.eq('status', 'aprovado')
        }
    }

    // Filtro por tipo (só aplica se tipo for válido)
    const TIPOS_VALIDOS = ['relato', 'local', 'protesto', 'clima', 'ocorrencia']
    if (tipo && TIPOS_VALIDOS.includes(tipo)) {
        query = query.eq('tipo', tipo)
    }

    // Filtro por busca textual
    const term = search.trim().replace(/[,()"\\*%]/g, ' ').trim()
    if (term) {
        query = query.or(`texto_post.ilike.*${term}*,nome_usuario.ilike.*${term}*`)
    }

    const { data, error } = await query
    if (error) throw error
    return data.map(mapPost)
}

// Fila de moderação: posts pendentes + reportados
export async function fetchModerationQueue() {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .or('status.eq.pendente,report_count.gt.0')
        .order('data_criacao', { ascending: false })
    if (error) throw error
    return data.map(mapPost)
}

export async function fetchPostById(id) {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', Number(id))
        .single()
    if (error) throw error
    return mapPost(data)
}

// --- ESCRITA ---

async function uploadImage(file, userId) {
    const extension = (file.name.split('.').pop() || 'png').toLowerCase()
    const path = `${userId}/${crypto.randomUUID()}.${extension}`
    const { error } = await supabase.storage
        .from(POSTS_BUCKET)
        .upload(path, file, { contentType: file.type, cacheControl: '3600' })
    if (error) throw error
    const { data } = supabase.storage.from(POSTS_BUCKET).getPublicUrl(path)
    return data.publicUrl
}

// Cria post. Se tipo for 'ocorrencia' (denúncia) OU se o usuário não for admin/mod,
// fica pendente de moderação (RF007, RF017, RN003).
export async function createPost({ user, text, file, tipo = 'relato', isTrusted = false }) {
    const cleanText = text.trim()
    if (!cleanText && !file) throw new Error('Escreva algo ou escolha uma imagem para publicar.')
    if (file && file.size > MAX_IMAGE_SIZE) throw new Error('A imagem deve ter no máximo 5 MB.')

    const imageUrl = file ? await uploadImage(file, user.id) : null
    const status = isTrusted ? 'aprovado' : 'pendente'

    const { data, error } = await supabase
        .from('posts')
        .insert({
            user_id: user.id,
            foto_perfil: user.user_metadata?.avatar_url ?? null,
            nome_usuario: user.user_metadata?.name || user.email,
            email_usuario: user.email,
            data_criacao: new Date().toISOString(),
            foto_post: imageUrl,
            texto_post: cleanText || null,
            tipo,
            status,
        })
        .select()
        .single()
    if (error) throw error
    return mapPost(data)
}

export async function deletePost(id) {
    const { error } = await supabase.from('posts').delete().eq('id', Number(id))
    if (error) throw error
}

// --- MODERAÇÃO (RF008, RF018) ---

export async function reportPost(postId, reporterId, reason = '') {
    const { error } = await supabase
        .from('post_reports')
        .insert({ post_id: Number(postId), reporter_id: reporterId, reason })

    if (error) {
        // 23505 = unique_violation no PostgreSQL
        // significa que o mesmo usuário já denunciou este post
        if (error.code === '23505') {
            throw new Error('Você já denunciou esta publicação. Aguarde a análise da moderação.')
        }
        throw error
    }
}

export async function setPostStatus(id, status) {
    const { error } = await supabase
        .from('posts')
        .update({ status })
        .eq('id', Number(id))
    if (error) throw error
}

export async function clearPostReports(id) {
    const { error } = await supabase
        .from('posts')
        .update({ report_count: 0 })
        .eq('id', Number(id))
    if (error) throw error
    // apaga o histórico (best-effort; a policy de delete é do próprio reporter ou do mod)
    await supabase.from('post_reports').delete().eq('post_id', Number(id))
}