import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { FaTrashCan } from 'react-icons/fa6'
import { useAuth } from '../../context/AuthContext'
import { fetchComments, createComment, deleteComment } from '../../lib/comments'
import './CommentSection.css'

export default function CommentSection({ postId, compact = false }) {
    const { user, isAuthenticated, canModerate } = useAuth()
    const navigate = useNavigate()

    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true)
    const [text, setText] = useState('')
    const [sending, setSending] = useState(false)
    const [err, setErr] = useState('')

    useEffect(() => {
        if (!postId) return
        let ignore = false
        setLoading(true)
        setErr('')

        fetchComments(postId)
            .then((rows) => { if (!ignore) setComments(rows) })
            .catch((e) => { if (!ignore) setErr(e.message) })
            .finally(() => { if (!ignore) setLoading(false) })

        return () => { ignore = true }
    }, [postId])

    async function handleSubmit(event) {
        event.preventDefault()
        if (!isAuthenticated) { navigate('/login'); return }

        setErr('')
        setSending(true)
        try {
            const newComment = await createComment({ user, postId, text })
            setComments((current) => [...current, newComment])
            setText('')
        } catch (e) {
            setErr(e.message || 'Não foi possível enviar o comentário.')
        } finally {
            setSending(false)
        }
    }

    async function handleDelete(id) {
        if (!confirm('Excluir este comentário?')) return
        try {
            await deleteComment(id)
            setComments((current) => current.filter((c) => c.id !== id))
        } catch (e) {
            setErr(e.message)
        }
    }

    return (
        <section className={`comment-section ${compact ? 'comment-section-compact' : ''}`}>
            <header className="comment-header">
                <h3>Comentários ({comments.length})</h3>
            </header>

            {loading && <p className="comment-status">Carregando comentários…</p>}

            {!loading && comments.length === 0 && (
                <p className="comment-status">
                    Nenhum comentário ainda. Seja o primeiro a comentar.
                </p>
            )}

            {!loading && comments.length > 0 && (
                <ul className="comment-list">
                    {comments.map((c) => (
                        <li key={c.id} className="comment-item">
                            <img className="comment-avatar" src={c.avatar} alt="avatar" />
                            <div className="comment-body">
                                <div className="comment-meta">
                                    <strong>{c.name}</strong>
                                    <span className="comment-date">{c.date} · {c.time}</span>
                                    {canModerate && (
                                        <button
                                            type="button"
                                            className="comment-delete"
                                            onClick={() => handleDelete(c.id)}
                                            aria-label="Excluir comentário"
                                        >
                                            <FaTrashCan />
                                        </button>
                                    )}
                                </div>
                                <p className="comment-text">{c.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <form className="comment-form" onSubmit={handleSubmit}>
                <textarea
                    className="comment-input"
                    placeholder={isAuthenticated ? 'Escreva um comentário…' : 'Entre para comentar…'}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={compact ? 2 : 3}
                    maxLength={1000}
                    disabled={!isAuthenticated || sending}
                />
                <div className="comment-form-actions">
                    {err && <span className="comment-error">{err}</span>}
                    <button
                        type="submit"
                        className="comment-submit"
                        disabled={!isAuthenticated || sending || text.trim().length === 0}
                    >
                        {sending ? 'Enviando…' : 'Comentar'}
                    </button>
                </div>
            </form>
        </section>
    )
}