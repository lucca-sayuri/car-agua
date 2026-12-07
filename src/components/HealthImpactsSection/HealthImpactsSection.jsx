import './HealthImpactsSection.css'
import { HEALTH_BY_TAB } from './HealthImpactsData'

export default function HealthImpactsSection({ infoTab = 'agua' }) {
    const data = HEALTH_BY_TAB[infoTab]
    if (!data) return null

    return (
        <section className="health-impacts-section">
            <div className="health-impacts-header">
                <h2>{data.title}</h2>
                <p>{data.subtitle}</p>
            </div>

            <div className="health-impacts-list">
                {data.items.map((item) => (
                    <article key={item.title} className="health-impact-card">
                        <div className="health-impact-head">
                            <span className="health-impact-icon">{item.icon}</span>
                            <h3>{item.title}</h3>
                        </div>

                        <div className="health-impact-body">
                            <div className="health-impact-problem">
                                <span className="health-impact-label health-impact-label-problem">
                                    O problema
                                </span>
                                <p>{item.problem}</p>
                            </div>

                            <div className="health-impact-solution">
                                <span className="health-impact-label health-impact-label-solution">
                                    Como resolver
                                </span>
                                <p>{item.solution}</p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}