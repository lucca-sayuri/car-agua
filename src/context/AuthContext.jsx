import { createContext, useState, useContext, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { fetchProfile } from '../lib/profiles'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [session, setSession] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    async function loadProfile(userId) {
        if (!userId) { setProfile(null); return }
        try {
            const p = await fetchProfile(userId)
            setProfile(p)
        } catch (e) {
            console.error('Erro ao carregar profile:', e.message)
            setProfile(null)
        }
    }

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data?.session ?? null)
            loadProfile(data?.session?.user?.id).finally(() => setLoading(false))
        })

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, newSession) => {
            setSession(newSession)
            loadProfile(newSession?.user?.id)
        })

        return () => subscription.unsubscribe()
    }, [])

    const login = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        return data
    }

    const logout = async () => {
        const { error } = await supabase.auth.signOut()
        if (error) throw error
    }

    const refreshProfile = () => loadProfile(session?.user?.id)

    const user = session?.user ?? null
    const isAuthenticated = Boolean(user)
    const isAdmin = profile?.role === 'admin'

    return (
        <AuthContext.Provider value={{
            user, session, profile, isAuthenticated, isAdmin,
            loading, login, logout, refreshProfile,
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth deve ser usado dentro de um AuthProvider')
    return ctx
}