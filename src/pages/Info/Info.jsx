import './Info.css'
import InfoNav from '../../components/InfoNav/InfoNav'
import InfoText from '../../components/InfoText/InfoText'
import GraphCard from '../../components/GraphCard/GraphCard'
import PiChart from '../../components/PiChart/PiChart'
import BarChart from '../../components/BarChart/BarChart'
import LineChart from '../../components/LineChart/LineChart'
import ImpactsSection from '../../components/ImpactsSection/ImpactsSection'
import HealthImpactsSection from '../../components/HealthImpactsSection/HealthImpactsSection'  // NOVO
import HealthyActions from '../../components/HealthyActions/HealthyActions'
import { useParams } from 'react-router'
import { useEffect, useState } from 'react'
import { fetchInfoCharts } from '../../lib/infoContent'
import { fetchClimate, computeAlert } from '../../lib/climate'

function renderChart(chart) {
    const data = chart.data
    if (chart.chart_type === 'pie') return <PiChart data={data} />
    if (chart.chart_type === 'bar') return <BarChart data={data} />
    if (chart.chart_type === 'line') return <LineChart data={data} />
    return null
}

export default function Info() {
    const { infoTab = 'agua' } = useParams()
    const [charts, setCharts] = useState([])
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState('')
    const [alert, setAlert] = useState(null)

    useEffect(() => {
        fetchClimate().then(c => setAlert(computeAlert(c))).catch(() => {})
    }, [])

    useEffect(() => {
        let ignore = false
        setLoading(true)
        fetchInfoCharts(infoTab)
            .then(rows => { if (!ignore) { setCharts(rows); setErr('') } })
            .catch(e => { if (!ignore) setErr(e.message) })
            .finally(() => { if (!ignore) setLoading(false) })
        return () => { ignore = true }
    }, [infoTab])

    return (
        <div className="info-area">
            <InfoNav />
            <InfoText />

            {alert?.level === 'high' && infoTab === 'drenagem' && (
                <div className="info-alert">{alert.title} — {alert.message}</div>
            )}

            <div className="data-title">
                <h2>DADOS DE CARAGUATATUBA — {infoTab.toUpperCase()}</h2>
            </div>

            {loading && <p>Carregando gráficos…</p>}
            {err && <p style={{ color: '#c0392b' }}>Erro: {err}</p>}

            {!loading && !err && (
                charts.length === 0 ? (
                    <p style={{ padding: 20 }}>Nenhum gráfico cadastrado para esta aba.</p>
                ) : (
                    <div className="graph-grid">
                        {charts.map(c => (
                            <GraphCard key={c.id} title={c.title}>
                                {renderChart(c)}
                            </GraphCard>
                        ))}
                    </div>
                )
            )}

            {/* PROBLEMA AMBIENTAL */}
            <ImpactsSection infoTab={infoTab} />

            {/* PROBLEMA DE SAÚDE + SOLUÇÃO — específico do pilar */}
            <HealthImpactsSection infoTab={infoTab} />

            {/* SOLUÇÃO GERAL */}
            <HealthyActions infoTab={infoTab} />
        </div>
    )
}