import "./Select.css";

const Select = (props) => {
  return (
    <div className="select">
      <label>{props.label}</label>
      <select
        onChange={event => props.toChanged(event.target.value)}
        required={props.required}
        value={props.value}
        disabled={props.disabled}
      >
        <option value="">Selecionar</option>
        {
          props.itens.map(item => <option key={item}>{item}</option>)
        }
      </select>
    </div>
  )
}

export default Select;