import './App.css';
import Producto from './producto';
import ListaProductos from './componentes/listaProductos';
import HeaderComponent from './componentes/headerComponent';
import AdicionarProductoComponent from './componentes/adicionarProductoComponent';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {

  return (
    <div>
      <BrowserRouter>
        <HeaderComponent />
        <div className="container">
          <Routes>
            <Route exact path="/" element={<ListaProductos />}></Route>
            <Route path="/productos" element={<ListaProductos />}></Route>
            <Route path="/adicionar-producto" element={<AdicionarProductoComponent />}></Route>
            <Route path="/editar-producto/:id" element={<AdicionarProductoComponent />}></Route>
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
