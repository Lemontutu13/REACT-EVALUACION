import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import MyCard from './components/MyCard';

function App() {
  return (
    <>
      <Header title="Adopta un perrito" />

      <main className="container text-center mt-4">
        <div className="d-flex justify-content-center gap-4 flex-wrap">
          <MyCard
            imagen="https://placedog.net/400/300"
            nombre="Rocky"
            descripcion="Activo y cariñoso"
            textoTag="Disponible"
            colorTag="success"
          />

          <MyCard
            imagen="https://placedog.net/401/300"
            nombre="Luna"
            descripcion="Tierna y tranquila"
            textoTag="Urgente"
            colorTag="danger"
          />

          <MyCard
            imagen="https://placedog.net/402/300"
            nombre="Firulais"
            descripcion="Juguetón e inteligente"
            textoTag="Adoptado"
            colorTag="secondary"
          />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
