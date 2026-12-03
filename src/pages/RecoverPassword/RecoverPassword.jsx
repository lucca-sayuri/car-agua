import { useState } from 'react'
import { NavLink } from 'react-router'
import { sendPasswordReset } from '../../lib/profiles'
import './RecoverPassword.css'

export default function RecoverPassword() {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')
        setErrorMessage('')
        setLoading(true)

        try {
            const redirectTo = `${window.location.origin}/reset-password`
            await sendPasswordReset(email, redirectTo)
            setMessage(
                'Se este e-mail estiver cadastrado, você receberá um link para redefinir a senha em instantes (Se não receber, verifique a caixa de spam).'
            )
            setEmail('')
        } catch (error) {
            setErrorMessage(error.message || 'Não foi possível enviar o e-mail.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='recover-area'>
            <div className='recover-box'>
                <h1>RECUPERAR SENHA</h1>

                <form className='form-recover' onSubmit={handleSubmit}>
                    <label htmlFor="recover-email">E-mail cadastrado</label>
                    <input
                        id="recover-email"
                        type="email"
                        name="email"
                        placeholder="Insira o seu e-mail..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />

                    {errorMessage && <p role="alert" className='form-alert'>{errorMessage}</p>}
                    {message && <p role="status" className='form-status'>{message}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Enviando...' : 'Enviar link'}
                    </button>
                </form>

                <div className='recover-redirects'>
                    <NavLink to="/login">Voltar para o login</NavLink>
                </div>
            </div>
        </div>
    )
}