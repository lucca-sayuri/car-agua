// src/components/Post/Post.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { FaFlag } from 'react-icons/fa6'
import { useAuth } from '../../context/AuthContext'
import { reportPost, deletePost } from '../../lib/posts'
import './Post.css'

export default function Post({ id, pfp, name, email, time, date, text, image, onDeleted }) {
    const { user, isAuthenticated, canModerate } = useAuth()
    const navigate = useNavigate()
    const [info, setInfo] = useState('')
    const [reporting, setReporting] = useState(false)
    const [reported, setReported] = useState(false)
    const [err, setErr] = useState('')

    async function handleReport() {
    if (!isAuthenticated) { navigate('/login'); return }
    if (!confirm('Denunciar esta publicação para moderação?')) return
    
    setReporting(true)
    setErr('')

    try {
        await reportPost(id, user.id)
        setReported(true)
    } catch (e) {
        // Se já foi denunciado, marca como denunciado na UI
        // e mostra uma mensagem informativa (não um erro vermelho)
        if (e.message?.includes('já denunciou')) {
            setReported(true)
            setErr('')  // limpa qualquer erro anterior
        } else {
            setErr(e.message || 'Não foi possível denunciar.')
        }
    } finally {
        setReporting(false)
    }
}

    async function handleDelete() {
        if (!canModerate) return
        if (!confirm('Excluir este post?')) return
        try {
            await deletePost(id)
            onDeleted?.(id)
        } catch (e) {
            setErr(e.message)
        }
    }

    return (
        <div className="post-card">
            <div className="post-top">
                {status && status !== 'aprovado' && (
                    <div className={`post-status post-status-${status}`}>
                        {status === 'pendente' && '⏳ Aguardando moderação'}
                        {status === 'rejeitado' && '🚫 Rejeitado pela moderação'}
                    </div>
                )}
                <figure className="post-pfp"><img src={pfp} alt="pfp" /></figure>
                <div className="post-user">
                    <p className="post-name">{name}</p>
                    <p className="post-email greyed-out">{email}</p>
                </div>
                <div className="post-date greyed-out">
                    <p>{time}</p><p>{date}</p>
                </div>
            </div>

            <div className="post-body">
                <Link to={`/mural/${id}`} className="post-link">
                    <p className="post-text">{text}</p>
                    {image && <figure className="post-image"><img src={image} alt="post" /></figure>}
                </Link>
            </div>

            <div className="post-actions">
                <button
                    type="button"
                    className="report-btn"
                    onClick={handleReport}
                    disabled={reporting || reported}
                    title="Denunciar publicação"
                >
                    <FaFlag /> {reported ? 'Denunciado' : reporting ? 'Enviando…' : 'Denunciar'}
                </button>
                {canModerate && (
                    <button type="button" className="delete-btn" onClick={handleDelete}>
                        Excluir
                    </button>
                )}
            </div>
            {err && <p className="post-err">{err}</p>}
        </div>
    )
}