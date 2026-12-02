import { useParams } from "react-router"
import { useEffect, useState } from "react"
import { fetchInfoTab } from "../../lib/infoContent"
import './InfoText.css'

export default function InfoText() {
    const { infoTab } = useParams()
    const [tab, setTab] = useState(null)
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState('')

    useEffect(() => {
        if (!infoTab) return
        let ignore = false
        setLoading(true)
        fetchInfoTab(infoTab)
            .then(t => { if (!ignore) { setTab(t); setErr('') } })
            .catch(e => { if (!ignore) setErr(e.message) })
            .finally(() => { if (!ignore) setLoading(false) })
        return () => { ignore = true }
    }, [infoTab])

    if (loading) return <div className="info-text-box"><p>Carregando…</p></div>
    if (err || !tab) return <div className="info-text-box"><p>Conteúdo não encontrado.</p></div>

    return (
        <div className="info-text-box">
            <h1>{tab.title}</h1>
            <hr />
            <p>{tab.description}</p>
        </div>
    )
}