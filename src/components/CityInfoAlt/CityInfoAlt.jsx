import './CityInfoAlt.css'

export default function CityInfoAlt(props) {
    return (
        <>
            <div className={`info-card-alt ${props.color}`}>
                <h2 className='city-header-alt'>{props.title}</h2>
                <p className='city-content-alt'>{props.content}</p>
            </div>
        </>
    )
}