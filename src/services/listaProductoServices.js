import axios from "axios";

const CLIENTE_BASE_REST_API_URL = 'http://localhost:8080/api/v1/producto';

class ProductoServices {

    getAllProductos() {
        return axios.get(CLIENTE_BASE_REST_API_URL);
    }

    saveProducto(producto) {
        return axios.post(CLIENTE_BASE_REST_API_URL, producto);
    }

    getProductoById(id) {
        return axios.get(CLIENTE_BASE_REST_API_URL + '/' + id);
    }

    updateProducto(producto,id) {
        return axios.put(CLIENTE_BASE_REST_API_URL + '/' + id, producto);
    }

    deleteProducto(id) {
        return axios.delete(CLIENTE_BASE_REST_API_URL + '/' + id);
    }
}

// eslint-disable-next-line import/no-anonymous-default-export
export default new ProductoServices();