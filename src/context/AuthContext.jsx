import { createContext, useState, useContext, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabaseClient'
import { fetchProfile } from '../lib/profiles'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [session, setSession] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const reqIdRef = useRef(0)

    async function loadProfile(userId) {
        if (!userId) {
            setProfile(null)
            return
        }

        const myReq = ++reqIdRef.current

        try {
            const p = await fetchProfile(userId)

            // descarta resposta se uma requisição mais nova começou
            if (myReq !== reqIdRef.current) return

            setProfile(p)
        } catch (e) {
            if (myReq !== reqIdRef.current) return
            console.error('Erro ao carregar profile:', e.message)
            setProfile(null)
        }
    }

    useEffect(() => {
        let ignore = false

        supabase.auth.getSession().then(({ data }) => {
            if (ignore) return

            const s = data?.session ?? null
            setSession(s)

            loadProfile(s?.user?.id).finally(() => {
                if (!ignore) setLoading(false)
            })
        })

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, newSession) => {
                if (ignore) return

                // só reage a eventos que mudam o usuário
                if (!['SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED'].includes(event)) return

                setSession(newSession)
                setProfile(null) // ← LIMPA antes de recarregar (evita race)
                loadProfile(newSession?.user?.id)
            }
        )

        return () => {
            ignore = true
            subscription.unsubscribe()
        }
    }, [])

    const login = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        return data
    }

    const logout = async () => {
        const { error } = await supabase.auth.signOut()
        if (error) throw error
        setProfile(null)
    }

    const refreshProfile = async () => {
        const { data } = await supabase.auth.getUser()
        await loadProfile(data?.user?.id)
    }

    const user = session?.user ?? null
    const isAuthenticated = Boolean(user)

    const isAdmin = Boolean(
        user?.id &&
        profile?.id === user.id &&
        profile?.role === 'admin'
    )

    return (
        <AuthContext.Provider
            value={{
                user,
                session,
                profile,
                isAuthenticated,
                isAdmin,
                loading,
                login,
                logout,
                refreshProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth deve ser usado dentro de um AuthProvider')
    return ctx
}