import './HealthyActions.css'
import { ACTIONS_BY_TAB } from './HealthyActionsData'

export default function HealthyActions({ infoTab = 'agua' }) {
    const data = ACTIONS_BY_TAB[infoTab]
    if (!data) return null

    return (
        <section className="healthy-actions">
            <div className="actions-header">
                <h2>{data.title}</h2>
                <p>{data.subtitle}</p>
            </div>

            <div className="actions-grid">
                {data.actions.map((item) => (
                    <article key={item.title} className="action-card">
                        <span className="action-icon">{item.icon}</span>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </article>
                ))}
            </div>

            {data.disposal && data.disposal.length > 0 && (
                <div className="disposal-block">
                    <div className="disposal-header">
                        <h3>Descarte correto: o que vai onde</h3>
                        <p>Estes materiais NÃO podem ir para a pia, o vaso sanitário ou a rua.</p>
                    </div>

                    <div className="disposal-grid">
                        {data.disposal.map((item) => (
                            <article key={item.title} className="disposal-card">
                                <span className="disposal-icon">{item.icon}</span>
                                <h4>{item.title}</h4>
                                <p className="disposal-correct">
                                    <strong>Onde descartar:</strong> {item.correct}
                                </p>
                                <p className="disposal-wrong">
                                    <strong>O que NÃO fazer:</strong> {item.wrong}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            )}
        </section>
    )
}