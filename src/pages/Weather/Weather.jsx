import { useEffect, useState } from 'react'
import {
    fetchWeather, fetchHistorical, fetchAirQuality,
    describeWeather, windDirection, aqiLabel, formatDate,
} from '../../lib/weather'
import {
    weatherIcon, aqiIcon, uvIcon, STATIC_ICONS,
} from '../../lib/weatherIcons'
import './Weather.css'

export default function Weather() {
    const [weather, setWeather] = useState(null)
    const [history, setHistory] = useState(null)
    const [air, setAir] = useState(null)
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState('')

    useEffect(() => {
        let ignore = false
        setLoading(true)
        setErr('')

        Promise.all([fetchWeather(), fetchHistorical(), fetchAirQuality()])
            .then(([w, h, a]) => {
                if (ignore) return
                setWeather(w)
                setHistory(h)
                setAir(a)
            })
            .catch((e) => { if (!ignore) setErr(e.message) })
            .finally(() => { if (!ignore) setLoading(false) })

        return () => { ignore = true }
    }, [])

    if (loading) return <div className="weather-area"><p>Carregando dados meteorológicos…</p></div>
    if (err) return <div className="weather-area"><p className="weather-err">{err}</p></div>
    if (!weather) return null

    const c = weather.current
    const d = weather.daily
    const h = weather.hourly
    const aqi = aqiLabel(air?.current?.european_aqi)

    const CurrentIcon = weatherIcon(c.weather_code, c.is_day)
    const AqiIcon = aqiIcon(air?.current?.european_aqi)
    const UvIcon = uvIcon(c.uv_index)

    return (
        <div className="weather-area">
            {/* ===== CABEÇALHO ===== */}
            <header className="weather-header">
                <h1>Meteorologia — Caraguatatuba</h1>
                <p>Dados atuais, previsão de 16 dias, histórico de 7 dias e qualidade do ar.</p>
                <p className="weather-updated">Atualizado em {new Date().toLocaleString('pt-BR')}</p>
            </header>

            {/* ===== CLIMA ATUAL ===== */}
            <section className="weather-current">
                <div className="current-main">
                    <div className="current-temp">
                        <span className="current-value">{Math.round(c.temperature_2m)}°C</span>
                        <span className="current-desc">{describeWeather(c.weather_code)}</span>
                        <span className="current-feels">Sensação {Math.round(c.apparent_temperature)}°C</span>
                    </div>
                    <div className="current-icon">
                        <CurrentIcon />
                    </div>
                </div>

                <div className="current-grid">
                    <div className="current-item">
                        <STATIC_ICONS.droplet />
                        <span>Umidade</span>
                        <strong>{c.relative_humidity_2m}%</strong>
                    </div>
                    <div className="current-item">
                        <STATIC_ICONS.wind />
                        <span>Vento</span>
                        <strong>{c.wind_speed_10m} km/h {windDirection(c.wind_direction_10m)}</strong>
                    </div>
                    <div className="current-item">
                        <STATIC_ICONS.temp />
                        <span>Rajadas</span>
                        <strong>{c.wind_gusts_10m} km/h</strong>
                    </div>
                    <div className="current-item">
                        <STATIC_ICONS.gauge />
                        <span>Pressão</span>
                        <strong>{c.pressure_msl} hPa</strong>
                    </div>
                    <div className="current-item current-item-highlight">
                        <UvIcon />
                        <span>UV</span>
                        <strong>{c.uv_index}</strong>
                    </div>
                    <div className="current-item">
                        <STATIC_ICONS.eye />
                        <span>Nebulosidade</span>
                        <strong>{c.cloud_cover}%</strong>
                    </div>
                </div>
            </section>

            {/* ===== QUALIDADE DO AR ===== */}
            {air?.current && (
                <section className="weather-aqi">
                    <div className="aqi-header">
                        <div className="aqi-title">
                            <AqiIcon className="aqi-icon" />
                            <h2>Qualidade do ar</h2>
                        </div>
                        <span className="aqi-badge" style={{ color: aqi.color }}>
                            {aqi.label} ({air.current.european_aqi})
                        </span>
                    </div>
                    <div className="aqi-grid">
                        <div className="aqi-item"><span>PM2.5</span><strong>{air.current.pm2_5} µg/m³</strong></div>
                        <div className="aqi-item"><span>PM10</span><strong>{air.current.pm10} µg/m³</strong></div>
                        <div className="aqi-item"><span>Ozônio (O₃)</span><strong>{air.current.ozone} µg/m³</strong></div>
                        <div className="aqi-item"><span>Dióxido de nitrogênio (NO₂)</span><strong>{air.current.nitrogen_dioxide} µg/m³</strong></div>
                    </div>
                </section>
            )}

            {/* ===== PREVISÃO DIÁRIA (16 DIAS) ===== */}
            <section className="weather-daily">
                <h2>Previsão — próximos 16 dias</h2>
                <div className="daily-scroll">
                    {d.time.map((date, i) => {
                        const Icon = weatherIcon(d.weather_code[i], 1)
                        return (
                            <div key={date} className="daily-card">
                                <span className="daily-date">{formatDate(date)}</span>
                                <Icon className="daily-icon" />
                                <span className="daily-desc">{describeWeather(d.weather_code[i])}</span>
                                <span className="daily-temp">{Math.round(d.temperature_2m_max[i])}° / {Math.round(d.temperature_2m_min[i])}°</span>
                                <span className="daily-rain">Chuva: {d.precipitation_probability_max[i]}%</span>
                                <span className="daily-uv">UV: {d.uv_index_max[i]}</span>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* ===== PREVISÃO HORÁRIA (próximas 24h) ===== */}
            <section className="weather-hourly">
                <h2>Previsão hora a hora — próximas 24h</h2>
                <div className="hourly-scroll">
                    {h.time.slice(0, 24).map((time, i) => (
                        <div key={time} className="hourly-card">
                            <span className="hourly-hour">{new Date(time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                            <span className="hourly-temp">{Math.round(h.temperature_2m[i])}°C</span>
                            <span className="hourly-rain">{h.precipitation_probability[i]}%</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== HISTÓRICO (últimos 7 dias) ===== */}
            {history?.daily && (
                <section className="weather-history">
                    <h2>Histórico — últimos 7 dias</h2>
                    <div className="history-grid">
                        {history.daily.time.map((date, i) => {
                            const Icon = weatherIcon(history.daily.weather_code[i], 1)
                            return (
                                <div key={date} className="history-card">
                                    <span className="history-date">{formatDate(date)}</span>
                                    <Icon className="history-icon" />
                                    <span className="history-temp">{Math.round(history.daily.temperature_2m_max[i])}° / {Math.round(history.daily.temperature_2m_min[i])}°</span>
                                    <span className="history-rain">Chuva: {history.daily.precipitation_sum[i]} mm</span>
                                </div>
                            )
                        })}
                    </div>
                </section>
            )}

            {/* ===== SOL ===== */}
            <section className="weather-sun">
                <h2><STATIC_ICONS.sun /> Sol</h2>
                <div className="sun-grid">
                    <div className="sun-item"><span>Nascer</span><strong>{new Date(d.sunrise[0]).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</strong></div>
                    <div className="sun-item"><span>Pôr</span><strong>{new Date(d.sunset[0]).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</strong></div>
                    <div className="sun-item"><span>Duração do dia</span><strong>{Math.round(d.daylight_duration[0] / 60)} min</strong></div>
                </div>
            </section>
        </div>
    )
}