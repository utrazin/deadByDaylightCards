import { useState } from 'react';
import Banner from './Components/Banner';
import Form from './Components/Form';
import Category from './Components/Category';
import Footer from './Components/Footer';
function App() {

  const categories = [
    {
      name: 'Killer Roubadasso',
      primaryColor: '#757575',
      secondaryColor: '#000000'
    },
    {
      name: 'Depende do Dia',
      primaryColor: '#9E9E9E',
      secondaryColor: '#0D0D0D'
    },
    {
      name: 'Saco de Pancada de Surv',
      primaryColor: '#757575',
      secondaryColor: '#000000'
    },
    {
      name: 'Chase de 5 Gens',
      primaryColor: '#9E9E9E',
      secondaryColor: '#0D0D0D'
    },
    {
      name: 'Dá pro gasto',
      primaryColor: '#757575',
      secondaryColor: '#000000'
    },
    {
      name: 'Killer agradece',
      primaryColor: '#9E9E9E',
      secondaryColor: '#0D0D0D'
    }
  ];

  const [characters, setCharacters] = useState([]); 

  const toNewCharacter = (character) => {
    setCharacters([...characters, character]);
  }

  return (
    <div className="App">
      <Banner />
      <Form
        categories={categories.map(
          category => category.name
        )}
        onCreate={character => toNewCharacter(character)}
      />
      {
        categories.map(category =>
            <Category
            key={category.name}
            name={category.name}
            primaryColor={category.primaryColor}
            secondaryColor={category.secondaryColor}
            characters={characters.filter(character => character.category === category.name)}
            />
        )
      }
      <Footer />
    </div>
  );
}

export default App;
