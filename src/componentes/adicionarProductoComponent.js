import React, { useEffect, useState } from 'react';
import listaProductoServices from '../services/listaProductoServices';
import { useNavigate, useParams } from 'react-router-dom';


export const AdicionarProductoComponent = () => {

    const setId = "0";
    //const [id, setId] = useState(0);
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [precio, setPrecio] = useState('');
    const [cantidad_stock, setStock] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();
    const idP = id;

    console.log('Variable Original => ' + id);

    const saveOrUpdate = (e) => {
        e.preventDefault();


        if (id === undefined) {
            const id = setId;
            console.log('Creando nuevo producto con id => ' + id);
            const producto = { id, nombre, descripcion, precio, cantidad_stock };

            listaProductoServices.saveProducto(producto).then((response) => {
                navigate('/productos');

            }).catch((error) => {
                console.log("Error al guardar el producto", error);
            });
        } else {
            const id = setId;

            console.log('Primer ID => ' + id);
            const producto = { id, nombre, descripcion, precio, cantidad_stock };

            if (id === '0') {
                const id = idP;
                console.log('Segundo ID => ' + id);
                console.log(producto);
                listaProductoServices.updateProducto(id,producto).then((response) => {
                    navigate('/productos');

                }).catch((error) => {
                    console.log("Error al guardar el producto", error);
                });
            }
        }
    }

    useEffect(() => {
        if (id) {
            listaProductoServices.getProductoById(id).then((response) => {
                setNombre(response.data.nombre);
                setDescripcion(response.data.descripcion);
                setPrecio(response.data.precio);
                setStock(response.data.cantidad_stock);
            }).catch((error) => {
                console.log("Error al obtener el producto por ID", error);
            });
        }
    }, []);

    const title = () => {
        if (id === undefined) {
            return <h1 className='text-center'>Adicionar Producto</h1>;
        } else {
            return <h1 className='text-center'>Editar Producto</h1>;
        }
    };

    return (
        <div>
            <div className="container">
                <div className='row'>
                    <h1 className='text-center'>{title()}</h1>
                    <div className='card-body'>
                        <form>
                            <div className='form-group mb-2'>
                                <input
                                    type="hidden"
                                    name="id"
                                    value={id}
                                    onChange={(e) => (e.target.value)} />
                                <label>
                                    <h4>Nombre</h4>
                                    <input
                                        name="nombre"
                                        required
                                        placeholder="Nombre del producto"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                    />
                                </label>
                            </div>
                            <div className='form-group mb-2'>
                                <label>
                                    <h4>Descripción</h4>
                                    <input
                                        name="descripcion"
                                        required
                                        placeholder="Descripción del producto"
                                        value={descripcion}
                                        onChange={(e) => setDescripcion(e.target.value)}
                                    />
                                </label>
                            </div>
                            <div className='form-group mb-2'>
                                <label>
                                    <h4>Precio</h4>
                                    <input
                                        name="precio"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        required
                                        placeholder="0.00"
                                        value={precio}
                                        onChange={(e) => setPrecio(e.target.value)}
                                    />
                                </label>
                            </div>
                            <div className='form-group mb-2'>
                                <label>
                                    <h4>Stock</h4>
                                    <input
                                        name="stock"
                                        type="number"
                                        min="0"
                                        required
                                        placeholder="0"
                                        value={cantidad_stock}
                                        onChange={(e) => setStock(e.target.value)}
                                    />
                                </label>
                            </div>
                            <button className="btn btn-primary mt-3" onClick={(e) => saveOrUpdate(e)}>Guardar Producto</button>
                            <button className="btn btn-danger mt-3" style={{ marginLeft: '10px' }} onClick={() => navigate('/productos')}>Cancelar</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdicionarProductoComponent;