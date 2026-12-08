import { useRef, useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router'
import './WriteArea.css'
import { IoMdImage } from "react-icons/io"
import { IoCloseSharp } from "react-icons/io5"
import { useAuth } from '../../context/AuthContext'
import { createPost } from '../../lib/posts'
import { supabase } from '../../lib/supabaseClient'

const TIPOS = [
    { value: 'relato', label: 'Relato' },
    { value: 'local', label: 'Local' },
    { value: 'protesto', label: 'Protesto' },
    { value: 'clima', label: 'Clima' },
    { value: 'ocorrencia', label: 'Ocorrência / Denúncia' },
]

export default function WriteArea({ pfp, onPostCreated, isTrusted = false }) {
    const { user, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const [text, setText] = useState('')
    const [file, setFile] = useState(null)
    const [tipo, setTipo] = useState('relato')
    const [sending, setSending] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const fileInputRef = useRef(null)

    const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])
    useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl) }, [previewUrl])

    function handleFileChange(e) { setFile(e.target.files?.[0] ?? null) }
    function clearFile() { setFile(null); if (fileInputRef.current) fileInputRef.current.value = '' }

    async function handleSubmit() {
        if (!isAuthenticated) { navigate('/login'); return }
        setErrorMessage('')
        setSending(true)

        const { data: { session } } = await supabase.auth.getSession()
        if (!session?.user?.id) {
            setErrorMessage('Sua sessão expirou. Faça login novamente.')
            navigate('/login')
            return
        }

        setErrorMessage('')
        setSending(true)

        try {
            const newPost = await createPost({ user, text, file, tipo, isTrusted })
            setText(''); clearFile(); setTipo('relato')
            onPostCreated?.(newPost)
        } catch (e) {
            setErrorMessage(e.message || 'Não foi possível publicar no mural.')
        } finally {
            setSending(false)
        }
    }

    return (
        <div className='write-box'>
            <div className='top-area'>
                <figure className='write-pfp'>
                    <img src={pfp} alt="Profile Picture" />
                </figure>

                <textarea
                    name="mural-text"
                    className='mural-text'
                    placeholder='Comece a escrever no mural...'
                    maxLength={2000}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </div>

            <div className="write-meta">
                <label htmlFor="tipo-post" className="tipo-label">Tipo:</label>
                <select
                    id="tipo-post"
                    className="tipo-select"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                >
                    {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
                {!isTrusted && (
                    <span className="mod-note">Publicações passam por moderação.</span>
                )}
            </div>

            {previewUrl && (
                <div className="file-preview">
                    <div className="file-div">
                        <img src={previewUrl} className="file-image" alt="preview" />
                        <button type="button" className="img-delete" onClick={clearFile}>
                            <IoCloseSharp />
                        </button>
                    </div>
                </div>
            )}

            {errorMessage && <p className="write-err">{errorMessage}</p>}

            <div className='bottom-area'>
                <input
                    type="file" id="img-input" accept=".png,.jpg,.jpeg,.gif,.webp"
                    ref={fileInputRef} onChange={handleFileChange}
                />
                <div className="icons-area">
                    <label htmlFor="img-input" style={{ cursor: 'pointer' }}><IoMdImage /></label>
                </div>
                <button type="button" onClick={handleSubmit} disabled={sending}>
                    {sending ? 'Enviando…' : 'Publicar'}
                </button>
            </div>
        </div>
    )
}