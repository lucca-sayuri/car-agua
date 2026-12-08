import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { FaFlag, FaTrashCan } from 'react-icons/fa6'
import { useAuth } from '../../context/AuthContext'
import { reportPost, deletePost } from '../../lib/posts'
import './Post.css'

export default function Post({ id, pfp, name, email, time, date, text, image, userId, onDeleted }) {
    const { user, isAuthenticated, canModerate } = useAuth()
    const navigate = useNavigate()
    const [reporting, setReporting] = useState(false)
    const [reported, setReported] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [err, setErr] = useState('')
    const [info, setInfo] = useState('')

    // autor do post OU moderador/admin
    const isOwner = Boolean(user?.id && userId && user.id === userId)
    const canDelete = isOwner || canModerate

    // onDeleted pode chegar como função ou como string (safeJsonStringify no Mural)
    function callOnDeleted(postId) {
        if (typeof onDeleted === 'function') { onDeleted(postId); return }
        if (typeof onDeleted === 'string') {
            try {
                const fn = new Function(`return (${onDeleted})`)()
                fn?.(postId)
            } catch {
                /* ignora */
            }
        }
    }

    async function handleReport() {
        if (!isAuthenticated) { navigate('/login'); return }
        if (!confirm('Denunciar esta publicação para moderação?')) return

        setReporting(true)
        setErr('')
        setInfo('')

        try {
            await reportPost(id, user.id)
            setReported(true)
        } catch (e) {
            if (e.message?.includes('já denunciou')) {
                setReported(true)
                setInfo('Você já denunciou esta publicação.')
            } else {
                setErr(e.message || 'Não foi possível denunciar.')
            }
        } finally {
            setReporting(false)
        }
    }

    async function handleDelete() {
        if (!canDelete) return
        if (!confirm('Excluir este post? Esta ação não pode ser desfeita.')) return

        setDeleting(true)
        setErr('')

        try {
            await deletePost(id)
            callOnDeleted(id)
        } catch (e) {
            setErr(e.message || 'Não foi possível excluir o post.')
            setDeleting(false)
        }
    }

    return (
        <div className="post-card">
            <div className="post-top">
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
                    {image && (
                        <figure className="post-image">
                            <img src={image} alt="post" />
                        </figure>
                    )}
                </Link>
            </div>

            <div className="post-actions">
                {!isOwner && (
                    <button
                        type="button"
                        className="report-btn"
                        onClick={handleReport}
                        disabled={reporting || reported}
                        title="Denunciar publicação"
                    >
                        <FaFlag /> {reported ? 'Denunciado' : reporting ? 'Enviando…' : 'Denunciar'}
                    </button>
                )}
                {canDelete && (
                    <button
                        type="button"
                        className="delete-btn"
                        onClick={handleDelete}
                        disabled={deleting}
                        title={isOwner ? 'Excluir seu post' : 'Excluir post (moderação)'}
                    >
                        <FaTrashCan /> {deleting ? 'Excluindo…' : 'Excluir'}
                    </button>
                )}
            </div>

            {err && <p className="post-err">{err}</p>}
            {info && <p className="post-info">{info}</p>}
        </div>
    )
}