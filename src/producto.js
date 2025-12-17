import './producto.css';
import React, { useState, useEffect } from 'react';

const initialForm = {
    nombre: '',
    descripcion: '',
    precio: '',
    stock: ''
};

function Producto({ onSubmit, onCancelEdit, editingProduct, loading }) {


    const [form, setForm] = useState(initialForm);

    useEffect(() => {
        if (editingProduct) {
            setForm({
                nombre: editingProduct.nombre ?? '',
                descripcion: editingProduct.descripcion ?? '',
                precio: editingProduct.precio ?? '',
                stock: editingProduct.stock ?? ''
            });
        } else {
            setForm(initialForm);
        }
    }, [editingProduct]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            nombre: form.nombre.trim(),
            descripcion: form.descripcion.trim(),
            precio: parseFloat(form.precio),
            stock: parseInt(form.stock, 10)
        };
        onSubmit(payload);
    };

    const isEditing = Boolean(editingProduct);


    return (
        <div className="producto-card">
            <h2>{isEditing ? 'Editar producto' : 'Nuevo producto'}</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    <h4>Nombre</h4>
                    <input
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Nombre del producto"
                    />
                </label>
                <label>
                    <h4>Descripción</h4>
                    <input
                        name="descripcion"
                        value={form.descripcion}
                        onChange={handleChange}
                        required
                        placeholder="Descripción del producto"
                    />
                </label>
                <label>
                    <h4>Precio</h4>
                    <input
                        name="precio"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.precio}
                        onChange={handleChange}
                        required
                        placeholder="0.00"
                    />
                </label>
                <label>
                    <h4>Stock</h4>
                    <input
                        name="stock"
                        type="number"
                        min="0"
                        value={form.stock}
                        onChange={handleChange}
                        required
                        placeholder="0"
                    />
                </label>
                <div>
                    <button type="submit" className="btn-primary" disabled={loading}>Agregar</button>
                    {isEditing && (
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={onCancelEdit}
                            disabled={loading}
                            style={{ marginLeft: 8 }}
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default Producto;