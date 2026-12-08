import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { FaCloudShowersHeavy, FaTriangleExclamation, FaArrowRight } from 'react-icons/fa6'
import { fetchClimate, computeAlert } from '../../lib/climate'
import './ClimateAlert.css'

export default function ClimateAlert() {
    const [climate, setClimate] = useState(null)
    const [alert, setAlert] = useState(null)
    const [err, setErr] = useState('')

    useEffect(() => {
        let ignore = false
        fetchClimate()
            .then(c => {
                if (ignore) return
                setClimate(c)
                setAlert(computeAlert(c))
            })
            .catch(e => { if (!ignore) setErr(e.message) })
        return () => { ignore = true }
    }, [])

    if (err) return <p className="climate-err">{err}</p>
    if (!climate) return <p className="climate-loading">Consultando clima…</p>

    return (
        <div className={`climate-box climate-${alert?.level || 'none'}`}>
            <div className="climate-now">
                <FaCloudShowersHeavy aria-hidden />
                <span>
                    <strong>{climate.temperature}°C</strong> — {climate.description} em Caraguatatuba
                    {climate.precipitation > 0 && ` · ${climate.precipitation} mm agora`}
                </span>
            </div>

            {alert?.level !== 'none' && (
                <div className="climate-alert">
                    <FaTriangleExclamation aria-hidden />
                    <div>
                        <strong>{alert.title}</strong>
                        <p>{alert.message}</p>
                    </div>
                </div>
            )}

            <NavLink to="/clima" className="climate-more">
                Ver previsão<FaArrowRight aria-hidden />
            </NavLink>
        </div>
    )
}