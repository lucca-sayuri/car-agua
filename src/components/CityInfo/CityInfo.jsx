import './CityInfo.css'

export default function CityInfo(props) {
    return (
        <>
            <div className={`info-card ${props.color}`}>
                <h2 className='city-header'>{props.title}</h2>
                <hr />
                <p className='city-content'>{props.content}</p>
            </div>
        </>
    )
}