import React, { useState } from 'react';
import Encabezado from './components/Encabezado';
import Pie from './components/Pie';
import FormularioProducto from './components/FormularioProducto';
import ListaProductos from './components/ListaProductos';
import './App.css'; // Opcional, podés usar esto para estilos específicos de App

function App() {
    // ESTADO PRINCIPAL (Punto 4)
    const [productos, setProductos] = useState([
        { id: '1', nombre: 'Hamburguesa Clásica', precio: 3500, categoria: 'Hamburguesas' },
        { id: '2', nombre: 'Papas Rústicas', precio: 2200, categoria: 'Promociones' },
        { id: '3', nombre: 'Coca Cola', precio: 1500, categoria: 'Bebidas' },
    ]);

    // Estado para el filtro (Punto 9)
    const [busqueda, setBusqueda] = useState('');
    
    // Estado para saber si estamos editando (Punto 8: cambio de pantalla/sección)
    const [productoAEditar, setProductoAEditar] = useState(null);

    // Estado para mensajes de confirmación (Punto 9)
    const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

    // --- FUNCIONES CRUD ---

    const mostrarMensaje = (texto, tipo = 'exito') => {
        setMensaje({ texto, tipo });
        setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3000);
    };

    // ALTA Y EDICIÓN
    const guardarProducto = (datosFormulario) => {
        if (productoAEditar) {
            // Editando
            setProductos(productos.map(p => 
                p.id === productoAEditar.id ? { ...datosFormulario, id: p.id } : p
            ));
            setProductoAEditar(null);
            mostrarMensaje('Producto actualizado correctamente.');
        } else {
            // Creando
            const nuevoProducto = {
                ...datosFormulario,
                id: crypto.randomUUID() // ID único como pide la cátedra
            };
            setProductos([...productos, nuevoProducto]);
            mostrarMensaje('Producto agregado con éxito.');
        }
    };

    // BAJA
    const eliminarProducto = (id) => {
        if (window.confirm('¿Seguro que querés eliminar este producto?')) {
            setProductos(productos.filter(p => p.id !== id));
            mostrarMensaje('Producto eliminado.', 'error');
        }
    };

    // FILTRO (Se calcula en tiempo real, no se guarda en el estado como advirtió la cátedra)
    const productosFiltrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <>
            <Encabezado />
            
            <main>
                {/* Mensaje de confirmación */}
                {mensaje.texto && (
                    <div className={mensaje.tipo === 'exito' ? 'mensaje-exito' : 'mensaje-error'} 
                         style={{ display: 'block', margin: '20px auto', maxWidth: '800px', textAlign: 'center' }}>
                        {mensaje.texto}
                    </div>
                )}

                {/* Componente Formulario */}
                <FormularioProducto 
                    alGuardar={guardarProducto} 
                    productoAEditar={productoAEditar}
                    cancelarEdicion={() => setProductoAEditar(null)}
                />

                {/* Componente Listado y Buscador */}
                <section style={{ padding: '0 40px 60px', maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 className="titulo-pagina" style={{ fontSize: '2rem' }}>Listado de Productos</h2>
                    
                    <div className="campo" style={{ marginBottom: '30px', maxWidth: '400px' }}>
                        <label htmlFor="buscador">Buscar producto:</label>
                        <input 
                            type="search" 
                            id="buscador" 
                            placeholder="Ej: hamburguesa..." 
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </div>

                    <ListaProductos 
                        productos={productosFiltrados} 
                        alEditar={setProductoAEditar} 
                        alEliminar={eliminarProducto} 
                    />
                </section>
            </main>

            <Pie />
        </>
    );
}

export default App;