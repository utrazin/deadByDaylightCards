import "./SocialMidia.css";

const SocialMidia = (props) => {
  return(
    <a href={props.url} className="socialMidia" target="_blank" rel="noreferrer">
      <i class={`fa-brands ${props.icon}`}></i>
    </a>
  )
}

export default SocialMidia;