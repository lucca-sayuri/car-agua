import { NavLink } from "react-router"
import { useAuth } from "../../context/AuthContext"
import "./Header.css"
import ClimateAlert from '../ClimateAlert/ClimateAlert'

function navLinkClass({ isActive }) {
    return isActive ? "highlighted-nav-link" : ""
}

export default function Header() {
    const { user, isAuthenticated, profile } = useAuth()

    return (
        <header>
            <div className="logo">
                <NavLink to="/" id="logo-text">CarÁgua</NavLink>
            </div>

            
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