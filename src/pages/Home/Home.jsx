import { useEffect, useRef } from 'react'
import Placeholder from "../../assets/placeholder.png"
import Caragua from "../../assets/caragua.jpg"
import Obra from '../../assets/obra.jpg'
import './Home.css'
import { NavLink } from "react-router"


const AUTOPLAY_MS = 6000          // tempo entre trocas (6s)
const PAUSE_ON_INTERACTION_MS = 8000  // pausa após interação do usuário

export default function Home() {
    const scrollRef = useRef(null)
    const timerRef = useRef(null)
    const pausedUntilRef = useRef(0)

    useEffect(() => {
        const el = scrollRef.current
        if (!el) return

        const total = el.children.length
        if (total <= 1) return

        function currentIndex() {
            const width = el.clientWidth
            if (!width) return 0
            return Math.round(el.scrollLeft / width)
        }

        function goTo(index) {
            const width = el.clientWidth
            el.scrollTo({ left: width * index, behavior: 'smooth' })
        }

        function next() {
            // Se o usuário mexeu há pouco, respeita a pausa
            if (Date.now() < pausedUntilRef.current) return
            const idx = currentIndex()
            const nextIdx = (idx + 1) % total
            goTo(nextIdx)
        }

        function pause() {
            pausedUntilRef.current = Date.now() + PAUSE_ON_INTERACTION_MS
        }

        // Auto-play
        timerRef.current = setInterval(next, AUTOPLAY_MS)

        // Pausa quando o usuário interage (mouse, toque, scroll, teclado)
        el.addEventListener('mouseenter', pause)
        el.addEventListener('touchstart', pause, { passive: true })
        el.addEventListener('wheel', pause, { passive: true })
        el.addEventListener('keydown', pause)

        return () => {
            if (timerRef.current) clearInterval(timerRef.current)
            el.removeEventListener('mouseenter', pause)
            el.removeEventListener('touchstart', pause)
            el.removeEventListener('wheel', pause)
            el.removeEventListener('keydown', pause)
        }
    }, [])

    return (
        <div className="home-area">
            <div className="gradient-overlay" />

            <div className="banner-scroll" ref={scrollRef}>
                <figure className="banner banner-1">
                    <img src={Placeholder} alt="caragua" />
                    <div className="banner-text">
                        <h1>CarÁgua</h1>
                        <p>Acesse nossa página de informações, com dados, explicações e mais sobre o meio ambiente e o saneamento básico:</p>
                        <NavLink to="/info/agua">Saneamento</NavLink>
                    </div>
                </figure>

                <figure className="banner banner-2">
                    <img src={Caragua} alt="santo-antonio" />
                    <div className="banner-text">
                        <h1>CarÁgua</h1>
                        <p>Visite a página de notícias, com acontecimentos atuais sobre Caraguatatuba, sua infraestrutura, meio ambiente, saneamento e etc.</p>
                        <NavLink to="/noticias">Notícias</NavLink>
                    </div>
                </figure>

                <figure className="banner banner-3">
                    <img src={Obra} alt="Obra" />
                    <div className="banner-text">
                        <h1>CarÁgua</h1>
                        <p>Converse em nosso mural, relate acontecimentos da cidade e discuta com outros cidadãos sobre Caraguá:</p>
                        <NavLink to="/mural">Mural</NavLink>
                    </div>
                </figure>
            </div>
        </div>
    )
}