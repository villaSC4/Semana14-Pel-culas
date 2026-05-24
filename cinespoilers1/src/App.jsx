import Header from './componentes/Header';
import Card from './componentes/Card';
import { pelis } from './data/pelis';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <div className="movies-grid">
          {pelis.map((peli) => (
            <Card
              key={peli.id}
              img={peli.img}
              titulo={peli.titulo}
              genero={peli.genero}
              descripcion={peli.descripcion}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;