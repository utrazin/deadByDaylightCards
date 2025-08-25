import './Card.css'

const Card = (props) => {
  return(
    <div className='card'>
      <div className='cardHeader' style={{ backgroundColor: props.secondaryColor }}>
        <img src={props.imageUrl} alt={props.name}></img>
      </div>
      <div className='cardFooter'>
        <h4 style={{ color: props.secondaryColor }}>{props.name}</h4>
        <h5>{props.skills}</h5>
      </div>
    </div>
  )
}

export default Card