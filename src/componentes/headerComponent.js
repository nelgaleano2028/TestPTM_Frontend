import React from "react";

export const HeaderComponent = () => {
    return (
        <div>
            <header>
                <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
                    <div>
                        <a href="/" className="navbar-brand">Sistema de Gestión de Productos</a>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default HeaderComponent;