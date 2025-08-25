import './TextField.css'

const TextField = (props) => {

  const onType = (event) => {
    props.toChanged(event.target.value);
  }

  return (
    <div className="text-field">
      <label>{props.label}</label>
      <input
        value={props.value}
        onChange={onType}
        required={props.required}
      />
    </div>
  );
}

export default TextField;