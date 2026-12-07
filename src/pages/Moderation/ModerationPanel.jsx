// src/pages/Moderation/ModerationPanel.jsx
import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { fetchModerationQueue, setPostStatus, clearPostReports, deletePost } from '../../lib/posts'
import './ModerationPanel.css'

export default function ModerationPanel() {
    const { canModerate } = useAuth()
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState('')

    async function load() {
        setLoading(true); setErr('')
        try { setItems(await fetchModerationQueue()) }
        catch (e) { setErr(e.message) }
        finally { setLoading(false) }
    }

    useEffect(() => { if (canModerate) load() }, [canModerate])

    if (!canModerate) {
        return <div className="mod-area"><p>Acesso restrito a moderadores.</p></div>
    }

    async function approve(id) {
        try { await setPostStatus(id, 'aprovado'); await clearPostReports(id); await load() }
        catch (e) { setErr(e.message) }
    }
    async function reject(id) {
        try { await setPostStatus(id, 'rejeitado'); await load() }
        catch (e) { setErr(e.message) }
    }
    async function remove(id) {
        if (!confirm('Excluir definitivamente?')) return
        try { await deletePost(id); await load() }
        catch (e) { setErr(e.message) }
    }

    return (
        <div className="mod-area">
            <h1>Painel de Moderação</h1>
            {err && <p className="mod-err">{err}</p>}
            {loading && <p>Carregando fila…</p>}
            {!loading && items.length === 0 && <p>Nenhuma publicação pendente ou denunciada.</p>}

            <ul className="mod-list">
                {items.map(p => (
                    <li key={p.id} className="mod-item">
                        <div className="mod-item-head">
                            <strong>{p.name}</strong>
                            <span className={`mod-badge mod-${p.status}`}>{p.status}</span>
                            <span className="mod-tipo">{p.tipo}</span>
                            {p.reportCount > 0 && <span className="mod-reports">{p.reportCount} denúncia(s)</span>}
                        </div>
                        {p.text && <p className="mod-text">{p.text}</p>}
                        {p.image && <img src={p.image} alt="post" className="mod-img" />}
                        <div className="mod-actions">
                            <button onClick={() => approve(p.id)} className="btn-approve">Aprovar</button>
                            <button onClick={() => reject(p.id)} className="btn-reject">Rejeitar</button>
                            <button onClick={() => remove(p.id)} className="btn-delete">Excluir</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}