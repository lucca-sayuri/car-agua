import './News.css'
import NewsCard from '../../components/NewsCard/NewsCards'
import { FaSearch } from "react-icons/fa"
import { useEffect, useState } from 'react'
import { fetchNews } from '../../lib/news'
import placeholder from "../../assets/placeholder.png"

export default function News() {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [q, setQ] = useState('')

    useEffect(() => {
        fetchNews()
            .then(setItems)
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [])

    const filtered = items.filter(n =>
        n.title.toLowerCase().includes(q.toLowerCase()) ||
        n.description.toLowerCase().includes(q.toLowerCase())
    )

    return (
        <div className='news-area'>
            <div className='search-box'>
                <h1>NOTÍCIAS RECENTES</h1>
                <div className='search-area'>
                    <input
                        type="search" className="search-bar"
                        placeholder="Procurar..." value={q}
                        onChange={e => setQ(e.target.value)}
                    />
                    <button className="search-button"><FaSearch /></button>
                </div>
            </div>

            {loading ? <p>Carregando…</p> : (
                filtered.length === 0 ? (
                    <div className="news-empty">
                        <p><strong>Nenhuma notícia por aqui ainda.</strong></p>
                        <p>
                            {q
                                ? 'Nenhum resultado para sua busca. Tente outro termo.'
                                : 'Em breve publicaremos notícias sobre saneamento, meio ambiente e infraestrutura de Caraguatatuba.'}
                        </p>
                    </div>
                ) : (
                    <section className='news-grid'>
                        {filtered.map(n => (
                            <NewsCard
                                key={n.id}
                                image={n.image_url || placeholder}
                                title={n.title}
                                source={n.source_url || '#'}
                                desc={n.description}
                            />
                        ))}
                    </section>
                )
            )}
        </div>
    )
}