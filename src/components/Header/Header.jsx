import { NavLink } from "react-router"
import { useAuth } from "../../context/AuthContext"
import { FaEye } from "react-icons/fa6"
import { useState } from "react"
import "./Header.css"
import ClimateAlert from '../ClimateAlert/ClimateAlert'

function navLinkClass({ isActive }) {
    return isActive ? "highlighted-nav-link" : ""
}

export default function Header() {
    const { user, isAuthenticated, profile } = useAuth()
    const [highContrast, setHighContrast] = useState(() => {
        const saved = localStorage.getItem('car-agua-high-contrast')
        return saved === 'true' ? true : false
    })

    const toggleHighContrast = () => {
        setHighContrast(prev => {
            const next = !prev
            localStorage.setItem('car-agua-high-contrast', next)
            document.documentElement.setAttribute('data-mode', next ? 'high-contrast' : 'normal')
            return next
        })
    }

    return (
        <header>
            <div className="logo">
                <NavLink to="/" id="logo-text">CarÁgua</NavLink>
            </div>

            <button className="theme-toggle" onClick={toggleHighContrast} aria-label={
              highContrast ? 'Modo normal' : 'Modo de alta contraste'
            }>
              <FaEye />
            </button>
            
                <ClimateAlert />
            

            <nav className="nav-bar">
                <NavLink to="/" className={navLinkClass}>Início</NavLink>
                <NavLink to="/info/agua" className={navLinkClass}>Educação</NavLink>
                <NavLink to="/noticias" className={navLinkClass}>Notícias</NavLink>
                <NavLink to="/mural" className={navLinkClass}>Mural</NavLink>
                <NavLink to="/clima" className={navLinkClass}>Clima</NavLink>
                {isAuthenticated ? (
                    <NavLink to={`/perfil/${user.id}`} className={navLinkClass}>
                        {profile?.nome?.split(' ')[0] || 'Perfil'}
                    </NavLink>
                ) : (
                    <NavLink to="/login" className={navLinkClass}>Entrar</NavLink>
                )}
            </nav>
        </header>
    )
}