import './ImpactsSection.css'
import { IMPACTS_BY_TAB } from './impactsData'

export default function ImpactsSection({ infoTab = 'agua' }) {
    const data = IMPACTS_BY_TAB[infoTab]
    if (!data) return null

    return (
        <section className="impacts-section">
            <div className="impacts-header">
                <h2>{data.title}</h2>
                <p>{data.subtitle}</p>
            </div>

            <div className="impacts-columns">
                <div className="impacts-column">
                    <h3 className="impacts-column-title">Meio ambiente</h3>
                    <ul className="impacts-list">
                        {data.environmental.map((item) => (
                            <li key={item.title} className="impact-item">
                                <span className="impact-icon">{item.icon}</span>
                                <div>
                                    <strong>{item.title}</strong>
                                    <p>{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="impacts-column impacts-column-health">
                    <h3 className="impacts-column-title">Saúde pública</h3>
                    <ul className="impacts-list">
                        {data.health.map((item) => (
                            <li key={item.title} className="impact-item">
                                <span className="impact-icon impact-icon-health">{item.icon}</span>
                                <div>
                                    <strong>{item.title}</strong>
                                    <p>{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}