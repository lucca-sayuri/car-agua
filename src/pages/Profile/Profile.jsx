import './Profile.css'
import Placeholder from '../../assets/placeholder.png'
import { FaPencil } from "react-icons/fa6"
import { IoCloseSharp } from "react-icons/io5"
import { useRef, useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { useNavigate } from 'react-router'
import { FaRightFromBracket } from "react-icons/fa6"
import { useAuth } from '../../context/AuthContext'
import {
    updateProfile, uploadAvatar, changePassword, changeDisplayName, fetchProfile
} from '../../lib/profiles'
import AdminPanel from './AdminPanel'
import { supabase } from '../../lib/supabaseClient'

export default function Profile() {
    const { user, profile: myProfile, isAdmin, refreshProfile, logout } = useAuth()
    const { userid } = useParams()
    const navigate = useNavigate()

    const viewingId = userid || user?.id
    const isOwnProfile = user?.id === viewingId

    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [msg, setMsg] = useState('')
    const [err, setErr] = useState('')

    const popUpRef = useRef(null)
    const pfpInsertRef = useRef(null)
    const newPfpRef = useRef(null)
    const [pendingFile, setPendingFile] = useState(null)

    const [name, setName] = useState('')
    const [pwd, setPwd] = useState('')
    const [pwd2, setPwd2] = useState('')

    // carrega o profile a ser mostrado
    useEffect(() => {
        if (!viewingId) { setLoading(false); return }
        let ignore = false
        fetchProfile(viewingId)
            .then(p => { if (!ignore) { setProfile(p); setName(p?.nome || '') } })
            .catch(e => { if (!ignore) setErr(e.message) })
            .finally(() => { if (!ignore) setLoading(false) })
        return () => { ignore = true }
    }, [viewingId])

    function insertProfilePicture() {
        const curFiles = pfpInsertRef.current.files
        if (!curFiles?.length) return
        const f = curFiles[0]
        setPendingFile(f)
        newPfpRef.current.src = URL.createObjectURL(f)
        popUpRef.current.showModal()
    }

    async function confirmAvatar() {
        if (!pendingFile || !user) return
        try {
            const url = await uploadAvatar(user.id, pendingFile)
            await updateProfile(user.id, { avatar_url: url })
            setProfile(p => ({ ...p, avatar_url: url }))
            refreshProfile()
            popUpRef.current.close()
            setMsg('Foto atualizada!')
        } catch (e) { setErr(e.message) }
    }

    async function saveName() {
        if (!name.trim()) return
        try {
            await updateProfile(user.id, { nome: name.trim() })
            await changeDisplayName(name.trim())
            setProfile(p => ({ ...p, nome: name.trim() }))
            refreshProfile()
            setMsg('Nome atualizado!')
        } catch (e) { setErr(e.message) }
    }

    async function savePassword() {
        if (pwd.length < 8) { setErr('A senha precisa ter 8+ caracteres'); return }
        if (pwd !== pwd2) { setErr('As senhas não coincidem'); return }
        try {
            await changePassword(pwd)
            setPwd(''); setPwd2('')
            setMsg('Senha alterada!')
        } catch (e) { setErr(e.message) }
    }

    async function handleLogout() {
        try {
            await logout()
            navigate('/')
        } catch (e) {
            setErr(e.message || 'Não foi possível sair.')
        }
    }

    if (loading) return <div className="profile-area"><p>Carregando…</p></div>
    if (!profile) return <div className="profile-area"><p>Perfil não encontrado.</p></div>

    const canEdit = isOwnProfile && !isAdmin

    return (
        <>
            <div className="profile-area">
                <div className="profile-box">
                    {/* Modal de preview do avatar */}
                    <dialog className='pop-up' ref={popUpRef}>
                        <div className='new-pfp-title'>
                            <h1>A sua foto ficará assim:</h1>
                            <button className='close-popup' onClick={() => popUpRef.current.close()}>
                                <IoCloseSharp />
                            </button>
                        </div>
                        <hr />
                        <figure>
                            <img ref={newPfpRef} alt="new pfp" className='new-pfp' />
                            <div className='pfp-cutout'></div>
                        </figure>
                        <div className='button-div'>
                            <button className='confirm-button' onClick={confirmAvatar}>
                                Confirmar nova foto de perfil
                            </button>
                        </div>
                    </dialog>

                    <div className='pfp-div'>
                        <figure className="profile-picture">
                            <img src={profile.avatar_url || Placeholder} alt="pfp" />
                            {isOwnProfile && (
                                <>
                                    <input
                                        type="file"
                                        id="pfp-input"
                                        accept='.png,.jpg,.jpeg,.gif'
                                        ref={pfpInsertRef}
                                        onChange={insertProfilePicture}
                                    />
                                    <label className='pfp-edit-button' htmlFor='pfp-input'>
                                        Editar <FaPencil />
                                    </label>
                                </>
                            )}
                        </figure>
                    </div>

                    <div className="edit-profile">
                        <label>Nome</label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            disabled={!canEdit}
                        />
                        {canEdit && (
                            <button onClick={saveName} style={{ marginTop: 8, padding: 8, borderRadius: 8 }}>
                                Salvar nome
                            </button>
                        )}

                        <p style={{ marginTop: 16, opacity: 0.7 }}>
                            {profile.email} — {profile.role === 'admin' ? 'Administrador' : 'Usuário'}
                        </p>
                    </div>

                    {canEdit && (
                        <div className="edit-profile" style={{ marginTop: 24 }}>
                            <h3>Alterar senha</h3>
                            <label>Nova senha</label>
                            <input type="password" value={pwd} onChange={e => setPwd(e.target.value)} />
                            <label>Confirmar senha</label>
                            <input type="password" value={pwd2} onChange={e => setPwd2(e.target.value)} />
                            <button onClick={savePassword} style={{ marginTop: 8, padding: 8, borderRadius: 8 }}>
                                Alterar senha
                            </button>
                        </div>
                    )}

                    {isOwnProfile && (
                        <button className="logout-button" onClick={handleLogout}>
                            <FaRightFromBracket /> Sair da conta
                        </button>
                    )}

                    {err && <p style={{ color: '#ffb3b3' }}>{err}</p>}
                    {msg && <p style={{ color: '#b3ffcc' }}>{msg}</p>}
                </div>

                {isOwnProfile && isAdmin && <AdminPanel />}
            </div>
        </>
    )
}