import { useEffect, useState } from 'react'
import { fetchClimate, computeAlert } from '../../lib/climate'
import { FaTriangleExclamation } from 'react-icons/fa6'
import './GlobalAlertBanner.css'

export default function GlobalAlertBanner() {
    const [alert, setAlert] = useState(null)
    const [dismissed, setDismissed] = useState(false)

    useEffect(() => {
        fetchClimate()
            .then(c => setAlert(computeAlert(c)))
            .catch(() => {})
    }, [])

    if (dismissed) return null
    if (!alert || alert.level === 'none') return null

    return (
        <div className={`global-alert global-alert-${alert.level}`}>
            <FaTriangleExclamation className="global-alert-icon" />
            <div className="global-alert-text">
                <strong>{alert.title}</strong>
                <p>{alert.message}</p>
            </div>
            <button
                type="button"
                className="global-alert-close"
                onClick={() => setDismissed(true)}
                aria-label="Fechar alerta climático"
            >
                ×
            </button>
        </div>
    )
}