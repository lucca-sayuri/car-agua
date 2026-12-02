import './Profile.css'
import Placeholder from '../../assets/placeholder.png'
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";

import { useRef } from 'react';


export default function Profile(props) {
    const popUpRef = useRef(null)
    const pfpInsertRef = useRef(null)
    const newPfpRef = useRef(null)

    function insertProfilePicture() {
        const curFiles = pfpInsertRef.current.files
        newPfpRef.current.src = URL.createObjectURL(curFiles[0])
        popUpRef.current.showModal()
    }

    return (
        <>
            <div className="profile-area">
                <div className="profile-box">

                    <dialog className='pop-up' ref={popUpRef}>
                        <div className='new-pfp-title'>
                            <h1>A sua foto ficará assim:</h1>
                            <button className='close-popup' onClick={() => {popUpRef.current.close()}}><IoCloseSharp/></button>
                        </div>

                        <hr />

                        <figure>
                            <img src={"foto de perfil velha aqui"} alt="new pfp" className='new-pfp' ref={newPfpRef}/>
                            <div className='pfp-cutout'></div>
                        </figure>

                        <div className='button-div'>
                            <button className='confirm-button'>Confirmar nova foto de perfil</button>
                        </div>

                    </dialog>

                    <div className='pfp-div'>
                        <figure className="profile-picture">
                            <img src={Placeholder} alt={"teste"} />

                            <input type="file" name="pfp-input" id="pfp-input" accept='.png, .jpg, .jpeg, .gif' onChange={insertProfilePicture} ref={pfpInsertRef}/>
                            <label className='pfp-edit-button' htmlFor='pfp-input'>
                                Editar <FaPencil />
                            </label>
                        </figure>
                    </div>

                    <form className='edit-profile'>
                        <label htmlFor="edit-name">Nome</label>
                        <input type="text" name="edit-name" id="edit-name" defaultValue={"current name"} />    
                    </form>

                </div>
            </div>
        </>
    )
}