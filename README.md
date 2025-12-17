# Proyecto PTM - Gestión de Productos

Aplicación web desarrollada con React para la gestión de productos. Este proyecto fue creado con [Create React App](https://github.com/facebook/create-react-app).

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado en tu sistema:

- **Node.js** (versión 14 o superior)
- **npm** (viene incluido con Node.js) o **yarn**
- Un backend API ejecutándose en `http://localhost:8080/api/v1/producto`

### Verificar la instalación

Puedes verificar que tienes Node.js y npm instalados ejecutando en tu terminal:

```bash
node --version
npm --version
```

## 🚀 Configuración e Instalación

### 1. Clonar o descargar el proyecto

Si tienes el proyecto en un repositorio Git:

```bash
git clone <url-del-repositorio>
cd proyecto
```

### 2. Instalar dependencias

Instala todas las dependencias necesarias del proyecto:

```bash
npm install
```

Este comando instalará todas las dependencias listadas en `package.json`, incluyendo:
- React y React DOM
- React Router DOM
- Axios (para peticiones HTTP)
- React Scripts
- Y otras dependencias de desarrollo

### 3. Configurar el Backend API

**Importante:** Este proyecto requiere que un backend API esté ejecutándose en:

```
http://localhost:8080/api/v1/producto
```

Asegúrate de que:
- El servidor backend esté corriendo antes de iniciar la aplicación frontend
- El backend responda en el puerto 8080
- El endpoint base sea `/api/v1/producto`

Si necesitas cambiar la URL del API, edita el archivo:
```
src/services/listaProductoServices.js
```

Y modifica la constante `CLIENTE_BASE_REST_API_URL` con la URL de tu backend.

## ▶️ Ejecutar el Proyecto

### Modo Desarrollo

Para ejecutar la aplicación en modo desarrollo:

```bash
npm start
```

La aplicación se abrirá automáticamente en tu navegador en [http://localhost:3000](http://localhost:3000).

**Características del modo desarrollo:**
- La página se recarga automáticamente cuando realizas cambios en el código
- Los errores de linting se muestran en la consola
- Hot reload activado para una experiencia de desarrollo fluida

### Compilar para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Este comando:
- Crea una carpeta `build` con los archivos optimizados
- Minifica el código JavaScript y CSS
- Optimiza las imágenes y recursos estáticos
- Genera nombres de archivos con hash para mejor caché

Los archivos en la carpeta `build` están listos para ser desplegados en cualquier servidor web estático.

### Ejecutar Tests

Para ejecutar la suite de tests:

```bash
npm test
```

Esto iniciará el test runner en modo interactivo. Los tests se re-ejecutarán automáticamente cuando detecten cambios en los archivos.

## 📁 Estructura del Proyecto

```
proyecto/
├── public/                 # Archivos públicos estáticos
│   ├── index.html         # HTML principal
│   └── ...
├── src/                   # Código fuente de la aplicación
│   ├── componentes/       # Componentes React
│   │   ├── headerComponent.js
│   │   ├── listaProductos.js
│   │   └── adicionarProductoComponent.js
│   ├── services/          # Servicios para comunicación con API
│   │   └── listaProductoServices.js
│   ├── App.js             # Componente principal
│   ├── App.css            # Estilos del componente App
│   ├── index.js           # Punto de entrada de la aplicación
│   └── ...
├── package.json           # Dependencias y scripts del proyecto
└── README.md             # Este archivo
```

## 🛠️ Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

### `npm start`
Ejecuta la aplicación en modo desarrollo.

### `npm test`
Inicia el test runner en modo interactivo.

### `npm run build`
Construye la aplicación para producción en la carpeta `build`.

### `npm run eject`
**⚠️ Advertencia: Esta es una operación irreversible**

Ejecta la configuración de Create React App. Una vez ejecutado, no podrás volver atrás. Esto copia todos los archivos de configuración (webpack, Babel, ESLint, etc.) directamente en tu proyecto.

## 🔧 Solución de Problemas

### El puerto 3000 está en uso

Si el puerto 3000 ya está siendo utilizado, React te preguntará si deseas usar otro puerto. También puedes especificar un puerto diferente:

```bash
# Windows (PowerShell)
$env:PORT=3001; npm start

# Linux/Mac
PORT=3001 npm start
```

### Error de conexión con el backend

Si ves errores de conexión:
1. Verifica que el backend esté ejecutándose en `http://localhost:8080`
2. Comprueba que el endpoint `/api/v1/producto` esté disponible
3. Revisa la consola del navegador para ver los errores específicos
4. Asegúrate de que no haya problemas de CORS en el backend

### Problemas con las dependencias

Si tienes problemas al instalar las dependencias:

```bash
# Limpiar caché de npm
npm cache clean --force

# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 📚 Tecnologías Utilizadas

- **React 19.2.3** - Biblioteca de JavaScript para construir interfaces de usuario
- **React Router DOM 7.10.1** - Enrutamiento para aplicaciones React
- **Axios 0.27.2** - Cliente HTTP para realizar peticiones al API
- **React Scripts 5.0.1** - Scripts y configuración de Create React App

## 📝 Notas Adicionales

- Este proyecto utiliza React en modo estricto para detectar problemas potenciales
- Los estilos CSS están organizados por componente
- La aplicación utiliza React Router para la navegación entre páginas
- El proyecto está configurado con ESLint para mantener la calidad del código

## 🔗 Enlaces Útiles

- [Documentación de React](https://reactjs.org/)
- [Documentación de Create React App](https://facebook.github.io/create-react-app/docs/getting-started)
- [Documentación de React Router](https://reactrouter.com/)
- [Documentación de Axios](https://axios-http.com/)

## 📄 Licencia

Este proyecto es privado.
