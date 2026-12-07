// Coordenadas de Caraguatatuba-SP
const LAT = -23.6203
const LON = -45.4128
const URL = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
    `&current=temperature_2m,precipitation,rain,weather_code,wind_speed_10m` +
    `&hourly=precipitation&forecast_days=1&timezone=America%2FSao_Paulo`

// WMO weather codes → descrição PT-BR (subset relevante)
const WMO = {
    0: 'Céu limpo', 1: 'Principalmente limpo', 2: 'Parcialmente nublado', 3: 'Nublado',
    45: 'Neblina', 48: 'Neblina com geada',
    51: 'Garoa leve', 53: 'Garoa moderada', 55: 'Garoa densa',
    61: 'Chuva leve', 63: 'Chuva moderada', 65: 'Chuva forte',
    80: 'Pancadas leves', 81: 'Pancadas moderadas', 82: 'Pancadas violentas',
    95: 'Tempestade', 96: 'Tempestade com granizo', 99: 'Tempestade severa',
}

export async function fetchClimate() {
    const res = await fetch(URL)
    if (!res.ok) throw new Error('Não foi possível consultar o clima agora.')
    const json = await res.json()

    const c = json.current
    const precipNext6h = (json.hourly?.precipitation ?? [])
        .slice(0, 6)
        .reduce((a, b) => a + (b || 0), 0)

    return {
        temperature: c.temperature_2m,
        precipitation: c.precipitation,
        rain: c.rain,
        wind: c.wind_speed_10m,
        description: WMO[c.weather_code] ?? 'Condição desconhecida',
        weatherCode: c.weather_code,
        precipNext6h,
    }
}

// RF014/RN006: decide se há alerta
export function computeAlert(climate) {
    if (!climate) return { level: 'none', title: '', message: '' }

    const { weatherCode, precipitation, precipNext6h, rain } = climate

    const stormy = weatherCode >= 80
    const heavy = precipitation >= 5 || rain >= 5 || precipNext6h >= 15
    const medium = precipitation >= 1 || precipNext6h >= 5

    if (stormy || heavy) {
        return {
            level: 'high',
            title: 'Alerta de chuva forte',
            message: 'Risco elevado de enchentes e alagamentos. Evite áreas baixas, não descarte lixo na rua e redobre os cuidados com a água parada. Em caso de contato com água de enchente, procure atendimento médico se surgirem sintomas (febre, diarreia, feridas na pele).',
        }
    }
    if (medium) {
        return {
            level: 'medium',
            title: 'Atenção: chuva prevista',
            message: 'Há previsão de chuva nas próximas horas. Mantenha calhas limpas, evite entupir bueiros e fique atento a pontos de alagamento conhecidos no bairro.',
        }
    }
    return { level: 'none', title: '', message: '' }
}