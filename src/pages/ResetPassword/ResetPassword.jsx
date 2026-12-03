import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { supabase } from '../../lib/supabaseClient'
import './ResetPassword.css'

export default function ResetPassword() {
    const [password, setPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')
    const [message, setMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [ready, setReady] = useState(false)
    const navigate = useNavigate()

    // Supabase coloca o token de recovery na URL; precisamos "consumir" e detectar sessão
    useEffect(() => {
        // dispara o processamento dos tokens da URL
        supabase.auth.getSession().then(({ data }) => {
            if (data?.session) setReady(true)
            else setErrorMessage('Link inválido ou expirado. Solicite um novo.')
        })

        const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
            if (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') {
                setReady(true)
                setErrorMessage('')
            }
        })

        return () => subscription.unsubscribe()
    }, [])

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')
        setErrorMessage('')

        if (password.length < 8) {
            setErrorMessage('A senha precisa ter pelo menos 8 caracteres.')
            return
        }
        if (password !== passwordConfirm) {
            setErrorMessage('As senhas não coincidem.')
            return
        }

        setLoading(true)
        try {
            const { error } = await supabase.auth.updateUser({ password })
            if (error) throw error

            setMessage('Senha redefinida com sucesso! Redirecionando para o login...')
            setTimeout(() => navigate('/login'), 1800)
        } catch (error) {
            setErrorMessage(error.message || 'Não foi possível redefinir a senha.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='reset-area'>
            <div className='reset-box'>
                <h1>NOVA SENHA</h1>

                {!ready && errorMessage && (
                    <p className='form-alert'>{errorMessage}</p>
                )}

                {ready && (
                    <form className='form-reset' onSubmit={handleSubmit}>
                        <label htmlFor="reset-password">Nova senha</label>
                        <input
                            id="reset-password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />

                        <label htmlFor="reset-confirm">Confirme a nova senha</label>
                        <input
                            id="reset-confirm"
                            type="password"
                            value={passwordConfirm}
                            onChange={(e) => setPasswordConfirm(e.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />

                        {errorMessage && <p className='form-alert'>{errorMessage}</p>}
                        {message && <p className='form-status'>{message}</p>}

                        <button type="submit" disabled={loading}>
                            {loading ? 'Salvando...' : 'Redefinir senha'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}