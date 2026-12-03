import './Post.css'
import { Link, useNavigate } from 'react-router'
import { FaTrash } from 'react-icons/fa6'
import { useAuth } from '../../context/AuthContext'
import { deletePost } from '../../lib/posts'

export default function Post(props) {
    const { isAdmin } = useAuth()
    const navigate = useNavigate()

    async function handleDelete(e) {
        e.preventDefault()          // não navega pro post
        e.stopPropagation()         // não deixa o Link capturar

        if (!confirm('Excluir este post?')) return

        try {
            await deletePost(props.id)
            props.onDeleted?.(props.id)   // avisa o pai (Mural)
        } catch (err) {
            alert(err.message || 'Não foi possível excluir o post.')
        }
    }

    return (
        <Link className='post-link' to={{ pathname: `/mural/${props.id}` }} state={{ props }}>
            <div className="mural-post">
                <div className='post-top'>
                    <figure className='post-pfp'>
                        <img src={props.pfp} alt={props.name} />
                    </figure>
                    <div className='post-user'>
                        <p className='user-name'>{props.name}</p>
                        <p className='user-email greyed-out'>{props.email}</p>
                    </div>

                    <div className='date-time greyed-out'>
                        <p className='post-time'>{props.time}</p>
                        <p className='post-date'>{props.date}</p>
                    </div>

                    {isAdmin && (
                        <button
                            type="button"
                            className="post-delete"
                            title="Excluir post"
                            onClick={handleDelete}
                        >
                            <FaTrash/>
                        </button>
                    )}
                </div>

                <div className='post-bottom'>
                    <p className='post-text'>{props.text}</p>
                    {props.image && (
                        <figure className='post-image'>
                            <img src={props.image} alt="image" />
                        </figure>
                    )}
                </div>
            </div>
        </Link>
    )
}