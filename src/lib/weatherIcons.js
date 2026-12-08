import {
    FaSun, FaMoon, FaCloudSun, FaCloudMoon, FaCloud,
    FaCloudRain, FaCloudShowersHeavy, FaCloudBolt,
    FaSnowflake, FaSmog, FaWind, FaDroplet,
    FaTemperatureHigh, FaTemperatureLow, FaEye, FaGaugeHigh,
    FaSunPlantWilt, FaLeaf, FaLungs, FaFireFlameSimple,
    FaTriangleExclamation, FaCircleCheck, FaFaceGrinStars,
} from 'react-icons/fa6'

// WMO code → ícone (dia/noite)
export function weatherIcon(code, isDay = 1) {
    if (code === 0) return isDay ? FaSun : FaMoon
    if (code === 1 || code === 2) return isDay ? FaCloudSun : FaCloudMoon
    if (code === 3) return FaCloud
    if (code === 45 || code === 48) return FaSmog
    if (code >= 51 && code <= 57) return FaCloudRain
    if (code >= 61 && code <= 67) return FaCloudRain
    if (code >= 71 && code <= 77) return FaSnowflake
    if (code >= 80 && code <= 82) return FaCloudShowersHeavy
    if (code >= 95 && code <= 99) return FaCloudBolt
    return FaCloud
}

// AQI europeu → ícone
export function aqiIcon(aqi) {
    if (aqi == null) return FaLungs
    if (aqi <= 20) return FaFaceGrinStars
    if (aqi <= 40) return FaCircleCheck
    if (aqi <= 60) return FaLeaf
    if (aqi <= 80) return FaTriangleExclamation
    return FaFireFlameSimple
}

// UV index → ícone
export function uvIcon(uv) {
    if (uv == null) return FaSun
    if (uv <= 2) return FaSun
    if (uv <= 5) return FaSunPlantWilt
    if (uv <= 7) return FaTriangleExclamation
    return FaFireFlameSimple
}

// Exporta os ícones "fixos" para os cards de detalhe
export const STATIC_ICONS = {
    wind: FaWind,
    droplet: FaDroplet,
    temp: FaTemperatureHigh,
    tempLow: FaTemperatureLow,
    eye: FaEye,
    gauge: FaGaugeHigh,
    sun: FaSun,
}