import ProductoServices from '../services/listaProductoServices';
import '../producto.css';
import React, {useEffect, useState} from 'react';

//function ListaProductos({ products, onEdit, onDelete, deletingId }) {

export const ListaProductos = ({ onEdit, onDelete, deletingId }) => {

    const [productos, setProductos] = useState([]);

    useEffect(() => {
        ProductoServices.getAllProductos().then((response) => {
            setProductos(response.data);
            console.log(response.data);
        }).catch((error) => {
            console.log("Error fetching products:", error);
        });
    },[]);

    const deleteProducto = (id) => {
        ProductoServices.deleteProducto(id).then(() => {
            setProductos(productos.filter(producto => producto.id !== id));
        }).catch((error) => {
            console.log("Error deleting product:", error);
        });
    }

    return (
        <div className="producto-card">
            <div>
                <h1 className="text-center">Listado de productos</h1>
                <a href="/adicionar-producto" className="btn btn-primary mb-2">Agregar Producto</a>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripcion</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        productos.map(Producto => 
                            <tr key={Producto.id}>
                                <td>{Producto.id}</td>
                                <td>{Producto.nombre}</td>
                                <td>{Producto.descripcion}</td>
                                <td><span className="badge">${Producto.precio?.toFixed(2)}</span></td>
                                <td>{Producto.cantidad_stock}</td>

                                <td>
                                    <a href={`/editar-producto/${Producto.id}`} className="btn btn-info">Editar</a>
                                    <button className="btn btn-danger" onClick={() => deleteProducto(Producto.id)}
                                        disabled={deletingId === Producto.id}>
                                        {deletingId === Producto.id ? 'Eliminando...' : 'Eliminar'}
                                    </button>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );
}

export default ListaProductos;