import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const DEFAULT_DATA = {
    labels: ['Janeiro', 'Fevereiro', 'Março'],
    datasets: [
        { label: 'Lixo reciclável jogado no chão', data: [4000, 3200, 2200], backgroundColor: 'rgb(35,86,120)' },
        { label: 'Lixo não-reciclável jogado no chão', data: [2500, 1700, 1200], backgroundColor: 'rgb(87,204,152)' },
    ]
}

const DEFAULT_OPTIONS = {
    scales: {
        x: { ticks: { color: 'rgb(16,42,59)', font: { family: 'DM Sans' } }, grid: { color: 'rgba(248,250,252,0)' } },
        y: { ticks: { color: 'rgb(16,42,59)', font: { family :'DM Sans' } }, grid: { color: 'rgba(16,42,59,0.6)' } },
    },
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
        legend: {
            position: 'bottom',
            labels: { color: 'white', font: { size: 12, family: 'DM Sans' } }
        }
    }
}

export default function BarChart({ data = DEFAULT_DATA, options = DEFAULT_OPTIONS }) {
    return <Bar data={data} options={options} />
}