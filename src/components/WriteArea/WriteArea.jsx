import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client';
import { useNavigate } from 'react-router'
import './WriteArea.css'
import { IoMdImage } from "react-icons/io";
import { MdOutlineGifBox } from "react-icons/md";
import { HiOutlineEmojiHappy } from "react-icons/hi";
import { useAuth } from '../../context/AuthContext'
import { createPost } from '../../lib/posts'
import { IoCloseSharp } from "react-icons/io5";



export default function WriteArea({ pfp, onPostCreated }) {
    const { user, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const [text, setText] = useState('')
    const [file, setFile] = useState(null)
    const [sending, setSending] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const fileInputRef = useRef(null)
    const fileArea = useRef(null)
    // (event) => setFile(event.target.files?.[0] ?? null)

    async function handleSubmit() {
        // quem não está logado não consegue postar, então manda pro login
        if (!isAuthenticated) {
            navigate('/login')
            return
        }

        setErrorMessage('')
        setSending(true)

        try {
            const newPost = await createPost({ user, text, file })

            setText('')
            setFile(null)
            if (fileInputRef.current) fileInputRef.current.value = ''

            onPostCreated?.(newPost)
        } catch (error) {
            setErrorMessage(error.message || 'Não foi possível publicar no mural.')
        } finally {
            setSending(false)
        }
    }


    function updatePreview() {
        const curFiles = fileInputRef.current.files

        if (curFiles.length != 0 && curFiles.length <= 4) {
            console.log(curFiles)
            const image = document.createElement("img")
            const imgButton = document.createElement("button")
            const imgDiv = document.createElement("div")
            const buttonRoot = createRoot(imgButton)

            imgButton.className = "img-delete"
            imgButton.addEventListener("click", () => {
                imgButton.parentElement.remove()
            })
            imgDiv.className = "file-div"
            image.className = "file-image"
            image.src = URL.createObjectURL(curFiles[0])
            fileArea.current.appendChild(imgDiv)
            imgDiv.appendChild(image)
            imgDiv.appendChild(imgButton)
            buttonRoot.render(<IoCloseSharp/>)
        }
    }

    return (
        <>
            <div className='write-box'>
                <div className='top-area'>
                    <figure className='write-pfp'>
                        <img src={pfp} alt="Profile Picture" />
                    </figure>

                    <textarea name="mural-text" className='mural-text' placeholder='Comece a escrever no mural...' maxLength="300" value={text} onChange={(event) => setText(event.target.value)}></textarea>
                </div>
                <div className='file-preview' ref={fileArea}>

                </div>
                <div className='bottom-area'>
                    <div className='icons-area'>
                        <input type="file" name="img-input" id='img-input' accept='.png, .jpg, .jpeg, .gif' ref={fileInputRef} onChange={updatePreview} />
                        <label htmlFor="img-input" className='img-button' title={file ? file.name : undefined}><IoMdImage /></label>
                        <MdOutlineGifBox />
                        <HiOutlineEmojiHappy />
                    </div>

                    <button type="submit" className='post-button' onClick={handleSubmit} disabled={sending}>
                        {sending ? 'ENVIANDO...' : 'ENVIAR'}
                    </button>
                </div>

                {errorMessage && <p role="alert" style={{ color: '#ffb3b3', fontSize: '14px', margin: '8px 0 0' }}>{errorMessage}</p>}
            </div>
        </>
    )
}
