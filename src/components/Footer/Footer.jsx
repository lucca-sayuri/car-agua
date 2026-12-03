import './Footer.css'
import { NavLink } from 'react-router'
import { FaSquareXTwitter, FaSquareGithub, FaSquareInstagram } from "react-icons/fa6";
import { useAuth } from "../../context/AuthContext"



export default function Footer() {
    const { user, isAuthenticated, profile } = useAuth()

    return (
        <>
            <div className="footer-box">
                <div className='footer-left'>
                    <div className='footer-col'>
                        <h4>Navegação</h4>
                        <NavLink to="/">Início</NavLink>
                        <NavLink to="/info/agua">Saneamento</NavLink>
                        <NavLink to="/noticias">Notícias</NavLink>
                        <NavLink to="/mural">Mural</NavLink>
                        {isAuthenticated
                            ? <NavLink to={`/perfil/${user.id}`}>
                                {profile?.nome?.split(' ')[0] || 'Perfil'}
                            </NavLink>
                            : <NavLink to="/login">Entrar</NavLink>
                        }
                    </div>

                    <div className='footer-col'>
                        <h4>APIs</h4>
                        <a href="https://react.dev/">React</a>
                        <a href="https://reactrouter.com/">React Router</a>
                        <a href="https://react-icons.github.io/react-icons/">React Icons</a>
                        <a href="https://supabase.com/">Supabase</a>
                        <a href="https://www.chartjs.org/">Chart JS</a>
                    </div>

                </div>

                <div className='footer-right'>
                    <div className='socials'>
                        <a href="https://github.com/lucca-sayuri/car-agua/tree/main"><FaSquareGithub /></a>
                        <a href="https://x.com"><FaSquareXTwitter /></a>
                        <a href="https://instagram.com"><FaSquareInstagram /></a>
                    </div>

                    <div className='contacts'>
                        <p>email.exemplo@email.com</p>
                        <p>(+55) 98765-4321</p>
                    </div>
                </div>
            </div>
        </>
    )
}