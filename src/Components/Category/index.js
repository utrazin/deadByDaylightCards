import "./Category.css";
import Card from '../Card'

const Category = (props) => {
  return (
    (props.characters.length > 0) &&
    <section className="category" style={{ backgroundColor: props.primaryColor }}>
      <h3 style={{ borderColor: props.secondaryColor }}>{props.name}</h3>
      <div className='characters'>
        {
          props.characters.map(character => 
            <Card
              key={character.name}
              name={character.name}
              skills={character.skills}
              imageUrl={character.image}
              secondaryColor={props.secondaryColor}
            />
          )
        }
      </div>
    </section>
  );
}

export default Category;