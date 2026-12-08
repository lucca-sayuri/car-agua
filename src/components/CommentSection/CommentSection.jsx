import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { FaTrashCan, FaEyeSlash, FaEye } from 'react-icons/fa6'
import { useAuth } from '../../context/AuthContext'
import {
    fetchComments,
    createComment,
    deleteComment,
    setCommentHidden,
} from '../../lib/comments'
import './CommentSection.css'

export default function CommentSection({ postId, compact = false }) {
    const { user, isAuthenticated, isAdmin, isModerator, canModerate } = useAuth()
    const navigate = useNavigate()

    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true)
    const [text, setText] = useState('')
    const [sending, setSending] = useState(false)
    const [err, setErr] = useState('')
    const [showHidden, setShowHidden] = useState(false)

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

    // AUTOR apaga / ADMIN apaga
    async function handleDelete(id) {
        if (!confirm('Excluir este comentário? Esta ação não pode ser desfeita.')) return
        try {
            await deleteComment(id)
            setComments((current) => current.filter((c) => c.id !== id))
        } catch (e) {
            setErr(e.message)
        }
    }

    // MODERADOR/ADMIN oculta ou reexibe
    async function handleToggleHidden(id, ocultoAtual) {
        const msg = ocultoAtual
            ? 'Reexibir este comentário?'
            : 'Ocultar este comentário? Ele deixa de aparecer para o público, mas fica registrado.'
        if (!confirm(msg)) return

        try {
            await setCommentHidden(id, !ocultoAtual, user.id)
            setComments((current) =>
                current.map((c) =>
                    c.id === id ? { ...c, oculto: !ocultoAtual } : c
                )
            )
        } catch (e) {
            setErr(e.message)
        }
    }

    // ---- Derivações ----
    const visibleComments = comments.filter((c) => {
        if (!c.oculto) return true
        return showHidden && (isModerator || isAdmin)
    })

    const hiddenCount = comments.filter((c) => c.oculto).length
    const publicCount = comments.filter((c) => !c.oculto).length

    function commentPermissions(c) {
        const isOwner = Boolean(user?.id && c.userId && user.id === c.userId)
        return {
            isOwner,
            canHide: canModerate,
            canDelete: isOwner || isAdmin,
            isHidden: c.oculto,
        }
    }

    // ---- Render ----
    return (
        <section className={`comment-section ${compact ? 'comment-section-compact' : ''}`}>
            <header className="comment-header">
                <h3>Comentários ({publicCount})</h3>
                {canModerate && hiddenCount > 0 && (
                    <button
                        type="button"
                        className="comment-toggle-hidden"
                        onClick={() => setShowHidden((v) => !v)}
                        aria-label={showHidden ? 'Esconder comentários ocultos' : 'Mostrar comentários ocultos'}
                    >
                        {showHidden
                            ? 'Esconder ocultos'
                            : `Ver ${hiddenCount} oculto${hiddenCount > 1 ? 's' : ''}`}
                    </button>
                )}
            </header>

            {loading && <p className="comment-status">Carregando comentários…</p>}

            {!loading && visibleComments.length === 0 && (
                <p className="comment-status">
                    Nenhum comentário ainda. Seja o primeiro a comentar.
                </p>
            )}

            {!loading && visibleComments.length > 0 && (
                <ul className="comment-list">
                    {visibleComments.map((c) => {
                        const { canHide, canDelete, isHidden } = commentPermissions(c)
                        return (
                            <li
                                key={c.id}
                                className={`comment-item ${isHidden ? 'comment-item-hidden' : ''}`}
                            >
                                <img className="comment-avatar" src={c.avatar} alt={`Avatar de ${c.name}`} />
                                <div className="comment-body">
                                    <div className="comment-meta">
                                        <strong>{c.name}</strong>
                                        <span className="comment-date">{c.date} · {c.time}</span>
                                        {isHidden && (
                                            <span className="comment-hidden-badge">Oculto</span>
                                        )}

                                        <div className="comment-actions">
                                            {canHide && (
                                                <button
                                                    type="button"
                                                    className="comment-action comment-action-hide"
                                                    onClick={() => handleToggleHidden(c.id, isHidden)}
                                                    aria-label={isHidden ? 'Reexibir comentário' : 'Ocultar comentário'}
                                                    title={isHidden ? 'Reexibir' : 'Ocultar'}
                                                >
                                                    {isHidden ? <FaEye /> : <FaEyeSlash />}
                                                </button>
                                            )}
                                            {canDelete && (
                                                <button
                                                    type="button"
                                                    className="comment-action comment-action-delete"
                                                    onClick={() => handleDelete(c.id)}
                                                    aria-label="Excluir comentário"
                                                    title="Excluir"
                                                >
                                                    <FaTrashCan />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <p className="comment-text">{c.text}</p>
                                </div>
                            </li>
                        )
                    })}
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