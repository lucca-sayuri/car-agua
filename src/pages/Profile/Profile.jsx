import './Profile.css'
import Placeholder from '../../assets/placeholder.png'
import { FaCalendarDays } from "react-icons/fa6";

export default function Profile(props) {
    return (
        <>
            <div className="profile-area">
                <div className="profile-box">
                    <figure className="profile-picture">
                        <img src={Placeholder} alt={"teste"} />
                    </figure>

                    <div className='user-info'>
                        <div className='profile-user'>
                            <p className='profile-name'>{"jp games"}</p>
                            <p className='profile-email greyed-out'>{"email@exemplo.com.br"}</p>
                        </div>

                        <p className='date-joined greyed-out'><FaCalendarDays /> Entrou em {"Setembro, 2026"}</p>

                        <div className='profile-data'>
                            <p className='post-amount'><b>{5}</b> posts</p>
                        </div>
                    </div>

                    <div className='user-posts'>
                        
                    </div>
                </div>
            </div>
        </>
    )
}