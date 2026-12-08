// Coordenadas de Caraguatatuba-SP
const LAT = -23.6203
const LON = -45.4128
const TZ = 'America/Sao_Paulo'

// WMO weather codes → descrição PT-BR (subset relevante)
export const WMO = {
    0: 'Céu limpo', 1: 'Principalmente limpo', 2: 'Parcialmente nublado', 3: 'Nublado',
    45: 'Neblina', 48: 'Neblina com geada',
    51: 'Garoa leve', 53: 'Garoa moderada', 55: 'Garoa densa',
    61: 'Chuva leve', 63: 'Chuva moderada', 65: 'Chuva forte',
    66: 'Chuva congelante leve', 67: 'Chuva congelante forte',
    71: 'Neve leve', 73: 'Neve moderada', 75: 'Neve forte',
    80: 'Pancadas leves', 81: 'Pancadas moderadas', 82: 'Pancadas violentas',
    95: 'Tempestade', 96: 'Tempestade com granizo', 99: 'Tempestade severa',
}

export function describeWeather(code) {
    return WMO[code] ?? 'Condição desconhecida'
}

// ---------- FORECAST (atual + horário + diário) ----------
export async function fetchWeather() {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,pressure_msl,cloud_cover,uv_index,is_day` +
        `&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_direction_10m,uv_index,cloud_cover,pressure_msl,visibility` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant` +
        `&timezone=${encodeURIComponent(TZ)}&forecast_days=16&past_days=7`

    const res = await fetch(url)
    if (!res.ok) throw new Error('Não foi possível carregar a previsão.')
    return res.json()
}

// ---------- HISTÓRICO (últimos 7 dias, ERA5) ----------
export async function fetchHistorical() {
    const end = new Date()
    const start = new Date()
    start.setDate(start.getDate() - 7)

    const fmt = (d) => d.toISOString().split('T')[0]

    const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${LAT}&longitude=${LON}` +
        `&start_date=${fmt(start)}&end_date=${fmt(end)}` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max` +
        `&timezone=${encodeURIComponent(TZ)}`

    const res = await fetch(url)
    if (!res.ok) throw new Error('Não foi possível carregar o histórico.')
    return res.json()
}

// ---------- QUALIDADE DO AR (5 dias) ----------
export async function fetchAirQuality() {
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${LAT}&longitude=${LON}` +
        `&current=european_aqi,us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone` +
        `&hourly=european_aqi,pm2_5,pm10` +
        `&timezone=${encodeURIComponent(TZ)}&forecast_days=5`

    const res = await fetch(url)
    if (!res.ok) throw new Error('Não foi possível carregar a qualidade do ar.')
    return res.json()
}

// Helper: direção do vento em graus → ponto cardeal
export function windDirection(deg) {
    if (deg == null) return '—'
    const dirs = ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO']
    return dirs[Math.round(deg / 45) % 8]
}

// Helper: AQI europeu → rótulo e cor
export function aqiLabel(aqi) {
    if (aqi == null) return { label: '—', color: 'var(--color-white)' }
    if (aqi <= 20) return { label: 'Boa', color: '#b3ffcc' }
    if (aqi <= 40) return { label: 'Razoável', color: '#ffcf5a' }
    if (aqi <= 60) return { label: 'Moderada', color: '#ffcf5a' }
    if (aqi <= 80) return { label: 'Ruim', color: '#ffb3b3' }
    return { label: 'Muito ruim', color: '#ffb3b3' }
}

// Helper: formata data YYYY-MM-DD → "seg, 08/12"
export function formatDate(iso) {
    if (!iso) return ''
    const d = new Date(iso + 'T12:00:00')
    return d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })
}

