import { supabase } from './supabaseClient'

export async function fetchProfile(userId) {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle()

    if (error) throw error
    return data
}

export async function updateProfile(userId, updates) {
    const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()

    if (error) throw error
    return data
}

export async function uploadAvatar(userId, file) {
    const ext = (file.name.split('.').pop() || 'png').toLowerCase()
    const path = `${userId}/${crypto.randomUUID()}.${ext}`

    const { error: upErr } = await supabase.storage
        .from('avatars')
        .upload(path, file, { contentType: file.type })

    if (upErr) throw upErr

    const { data } = supabase.storage.from('avatars').getPublicUrl(path)
    const url = data.publicUrl

    await supabase.auth.updateUser({ data: { avatar_url: url } })
    return url
}

export async function changePassword(newPassword) {
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) throw error
}

export async function changeDisplayName(newName) {
    const { error } = await supabase.auth.updateUser({ data: { name: newName } })
    if (error) throw error
}

export async function sendPasswordReset(email, redirectTo) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo,
    })
    if (error) throw error
}

// append no final
export function getRoleLabel(role) {
    if (role === 'admin') return 'Administrador'
    if (role === 'moderator') return 'Moderador'
    return 'Usuário'
}