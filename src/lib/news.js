import { supabase } from './supabaseClient'

export const NEWS_BUCKET = 'news-images'
export const MAX_NEWS_IMAGE_SIZE = 5 * 1024 * 1024 // 5 MB

export async function uploadNewsImage(file, userId) {
  if (file.size > MAX_NEWS_IMAGE_SIZE) {
    throw new Error('A imagem deve ter no máximo 5 MB.')
  }

  const ext = (file.name.split('.').pop() || 'png').toLowerCase()
  const path = `${userId}/${crypto.randomUUID()}.${ext}`

  const { error } = await supabase.storage
    .from(NEWS_BUCKET)
    .upload(path, file, { contentType: file.type, cacheControl: '3600' })

  if (error) throw error

  const { data } = supabase.storage.from(NEWS_BUCKET).getPublicUrl(path)
  return data.publicUrl
}

export async function fetchNews() {
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function createNews(item) {
  const { data, error } = await supabase.from('news').insert(item).select().single()
  if (error) throw error
  return data
}

export async function updateNews(id, item) {
  const { data, error } = await supabase.from('news').update(item).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteNews(id) {
  const { error } = await supabase.from('news').delete().eq('id', id)
  if (error) throw error
}

