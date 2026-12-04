import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const DEFAULT_DATA = {
    labels: ['Com Acesso à água', 'Acesso Precário à água', 'Sem Acesso à água'],
    datasets: [{
        label: 'Número de habitantes',
        data: [125115, 29201, 15969],
        backgroundColor: ['rgba(35,86,120,0.8)', 'rgba(87,204,152,0.8)', '#5dcbcd'],
        borderColor: ['rgba(35,86,120,1)', 'rgba(87,204,152,1)', '#5dcbcd'],
        borderWidth: 1
    }]
}

const DEFAULT_OPTIONS = {
    responsive: true,
    plugins: {
        legend: {
            position: 'bottom',
            labels: { color: 'white', font: { size: 14, family: "DM Sans" } }
        }
    }
}

export default function PiChart({ data = DEFAULT_DATA, options = DEFAULT_OPTIONS }) {
    return <Pie data={data} options={options} />
}