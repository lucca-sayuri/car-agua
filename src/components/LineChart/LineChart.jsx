import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const DEFAULT_DATA = {
    labels: ['2021', '2022', '2023', '2024', '2025'],
    datasets: [{
        label: 'Receita',
        data: [8, 18, 20, 33, 36],
        borderColor: 'rgba(35,86,120,1)',
        tension: 0.25,
    }]
}

const DEFAULT_OPTIONS = {
    scales: {
        x: { ticks: { color: 'rgb(16,42,59)', font: { family: "DM Sans "} }, grid: { color: 'rgba(248,250,252,0)' } },
        y: { ticks: { color: 'rgb(16,42,59)', font: { family: "DM Sans "} }, grid: { color: 'rgba(16,42,59,0.6)' } },
    },
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
        legend: {
            position: 'bottom',
            labels: { color: 'white', font: { size: 14, family: "DM Sans" } }
        }
    }
}

export default function LineChart({ data = DEFAULT_DATA, options = DEFAULT_OPTIONS }) {
    return <Line data={data} options={options} />
}