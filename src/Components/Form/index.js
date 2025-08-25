import TextField from "../TextField";
import Select from "../Select";
import Button from "../Button";

import "./Form.css";

import { useState } from "react";

const Form = (props) => {

  const typeCharacter = [
    {
      value: "surv", label: "Sobrevivente"
    },
    {
      value: "killer", label: "Killer"
    }
  ];
  
  const [name, setName] = useState('');
  const [skills, setSkills] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);

  const onSubmit = (event) => {
    event.preventDefault();
    props.onCreate ({
      name,
      skills,
      image,
      category
    });
    clearForm();
  }
  
  const clearForm = () => {
    setCategory('');
    setImage('');
    setName('');
    setSkills('');  
    setType('');
  }

  return (
    <section className="form">
      <form onSubmit={onSubmit}>
        <h2>Cadastrar Personagem</h2>
        <TextField
          required={true}
          value={name}
          toChanged={value => setName(value)}
          label="Nome Personagem"
          />
        <TextField
          required={true}
          value={skills}
          toChanged={value => setSkills(value)}
          label="Habilidades Personagem"
          />
        <TextField
          value={image}
          toChanged={value => setImage(value)}
          label="Foto Personagem" 
          />
        <Select
          value={type}
          toChanged={value => {
            setType(value);
            setCategory('');
            setIsDisabled(false)
          }}
          required={true}
          label="Tipo do Personagem"
          itens={typeCharacter.map(type => type.label)}
        />
        <Select
          value={category}
          toChanged={value => setCategory(value)}
          required={true}
          disabled={isDisabled}
          label="Categoria"
          itens={
            type === "Killer" ?
            props.categories.slice(0, 3) : props.categories.slice(3, 6)
          }
        />  
        <Button >
          Salvar
        </Button>
      </form>
    </section>
  );
};

export default Form;
