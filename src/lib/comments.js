import { supabase } from './supabaseClient'
import placeholder from '../assets/placeholder.png'

function parseTimestamp(value) {
    if (!value) return null
    const normalized = String(value).replace(' ', 'T')
    const timePart = normalized.split('T')[1] ?? ''
    const hasZone = /(Z|[+-]\d{2}(:?\d{2})?)$/.test(timePart)
    const date = new Date(hasZone ? normalized : `${normalized}Z`)
    return Number.isNaN(date.getTime()) ? null : date
}

export function mapComment(row) {
    const date = parseTimestamp(row.created_at)
    return {
        id: String(row.id),
        postId: String(row.post_id),
        userId: row.user_id || null,
        name: row.autor_nome,
        email: row.autor_email,
        avatar: row.autor_foto || placeholder,
        text: row.texto,
        time: date ? date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '',
        date: date ? date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' }) : '',
        oculto: row.oculto ?? false,
    }
}

export async function fetchComments(postId) {
    const { data, error } = await supabase
        .from('comments')                    // ← nome real da tabela
        .select('*')
        .eq('post_id', Number(postId))
        .order('created_at', { ascending: true })
    if (error) throw error
    return data.map(mapComment)
}

export async function createComment({ user, postId, text }) {
    const cleanText = text.trim()
    if (!cleanText) throw new Error('Escreva algo antes de comentar.')
    if (cleanText.length > 1000) throw new Error('O comentário deve ter no máximo 1000 caracteres.')

    const { data, error } = await supabase
        .from('comments')                    // ← nome real da tabela
        .insert({
            post_id: Number(postId),
            user_id: user.id,
            autor_nome: user.user_metadata?.name || user.email,
            autor_email: user.email,
            autor_foto: user.user_metadata?.avatar_url ?? null,
            texto: cleanText,
        })
        .select()
        .single()

    if (error) throw error
    return mapComment(data)
}

export async function deleteComment(id) {
    const { error } = await supabase
        .from('comments')                    // ← nome real da tabela
        .delete()
        .eq('id', id)
    if (error) throw error
}

export async function setCommentHidden(id, oculto, moderatorId) {
    const payload = oculto
        ? { oculto: true,  ocultado_por: moderatorId, ocultado_em: new Date().toISOString() }
        : { oculto: false, ocultado_por: null, ocultado_em: null }

    const { error } = await supabase
        .from('comments')                    // ← nome real da tabela
        .update(payload)
        .eq('id', id)
    if (error) throw error
}