import { Link } from "react-router"
import './NewsCard.css'

export default function NewsCard({ image, title, source, desc }) {
    const isExternal = /^https?:\/\//i.test(source || '')

    return (
        <div className="card-box">
            <figure className="card-cover">
                <img src={image} alt={title} />
            </figure>

            <div className="text-area">
                <h1>{title}</h1>

                {isExternal ? (
                    <a href={source} target="_blank" rel="noreferrer">{source}</a>
                ) : source ? (
                    <Link to={source}>{source}</Link>
                ) : null}

                <p>{desc}</p>
            </div>
        </div>
    )
}