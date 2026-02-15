/**
 * ============================================================
 * SISTEMA DE GESTIÓN DE INVENTARIO - APLICACIÓN PRINCIPAL
 * ============================================================
 * 
 * DESCRIPCIÓN:
 * Aplicación web para la gestión de inventario de utensilios de cocina
 * con soporte para dos roles de usuario (Administrador y Empleado).
 * 
 * CARACTERÍSTICAS:
 * - CRUD completo de productos (utensilios de cocina)
 * - Gestión de empleados (crear, editar, eliminar)
 * - Control automático de stock
 * - Historial de movimientos con timestamps
 * - Persistencia total en localStorage
 * - Protección de vistas según rol
 * - Dashboard con estadísticas
 * - Sistema de categorías de utensilios
 * 
 * AUTOR: Senior Frontend Developer
 * ============================================================
 */

// ============================================================
// 1. VARIABLES GLOBALES
// ============================================================

let usuarioActual = null;
let productoEnEdicion = null;
let productoAEliminar = null;
let empleadoEnEdicion = null;
let empleadoAEliminar = null;
let modalProducto = null;
let modalEliminar = null;
let modalEmpleado = null;
let modalEliminarEmpleado = null;

// ============================================================
// 2. ESTRUCTURAS DE DATOS EN LOCALSTORAGE
// ============================================================

function inicializarDatos() {
    // Inicializar categorías
    if (!localStorage.getItem('categorias')) {
        const categoriasIniciales = [
            'Cuchillos',
            'Ollas y Sartenes',
            'Utensilios',
            'Baterías de Cocina',
            'Accesorios',
            'Otros'
        ];
        localStorage.setItem('categorias', JSON.stringify(categoriasIniciales));
    }

    // Usuarios predefinidos - Admin requiere contraseña, Empleados no
    if (!localStorage.getItem('usuarios')) {
        const usuarios = [
            {
                id: 1,
                nombre: 'admin',
                password: '1234',
                rol: 'administrador',
                email: 'admin@sistema.com',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 2,
                nombre: 'empleado1',
                password: null, // Sin contraseña para empleado
                rol: 'empleado',
                email: 'empleado1@empresa.com',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 3,
                nombre: 'empleado2',
                password: null, // Sin contraseña para empleado
                rol: 'empleado',
                email: 'empleado2@empresa.com',
                fechaCreacion: new Date().toISOString()
            }
        ];
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }

    // Productos iniciales - Utensilios de Cocina
    if (!localStorage.getItem('productos')) {
        const productosIniciales = [
            {
                id: 1,
                codigo: 'UCUT001',
                nombre: 'Cuchillo de Chef 8 pulgadas',
                categoria: 'Cuchillos',
                cantidad: 15,
                stockMinimo: 5,
                precio: 35.00,
                descripcion: 'Cuchillo profesional de acero inoxidable',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 2,
                codigo: 'UCUT002',
                nombre: 'Cuchillo Santoku',
                categoria: 'Cuchillos',
                cantidad: 12,
                stockMinimo: 4,
                precio: 32.00,
                descripcion: 'Cuchillo japonés versátil',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 3,
                codigo: 'UCUT003',
                nombre: 'Cuchillo Jamonero',
                categoria: 'Cuchillos',
                cantidad: 8,
                stockMinimo: 3,
                precio: 28.00,
                descripcion: 'Cuchillo para corte fino de carnes',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 4,
                codigo: 'UOLS001',
                nombre: 'Sartén antiadherente 10 pulgadas',
                categoria: 'Ollas y Sartenes',
                cantidad: 20,
                stockMinimo: 8,
                precio: 25.00,
                descripcion: 'Sartén con recubrimiento antiadherente',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 5,
                codigo: 'UOLS002',
                nombre: 'Olla de acero inoxidable 6 litros',
                categoria: 'Ollas y Sartenes',
                cantidad: 10,
                stockMinimo: 4,
                precio: 45.00,
                descripcion: 'Olla para cocción de alimentos grandes',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 6,
                codigo: 'UOLS003',
                nombre: 'Wok de 14 pulgadas',
                categoria: 'Ollas y Sartenes',
                cantidad: 7,
                stockMinimo: 3,
                precio: 38.00,
                descripcion: 'Wok para cocina asiática',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 7,
                codigo: 'UUTE001',
                nombre: 'Batidor de varillas',
                categoria: 'Utensilios',
                cantidad: 25,
                stockMinimo: 10,
                precio: 8.00,
                descripcion: 'Batidor profesional de acero',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 8,
                codigo: 'UUTE002',
                nombre: 'Cuchara de madera para cocinar',
                categoria: 'Utensilios',
                cantidad: 0,
                stockMinimo: 8,
                precio: 5.00,
                descripcion: 'Cuchara de madera natural',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 9,
                codigo: 'UUTE003',
                nombre: 'Tabla de corte de vidrio',
                categoria: 'Utensilios',
                cantidad: 18,
                stockMinimo: 6,
                precio: 15.00,
                descripcion: 'Tabla de corte resistente y fácil de limpiar',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 10,
                codigo: 'UBAT001',
                nombre: 'Batería de ollas completa 10 piezas',
                categoria: 'Baterías de Cocina',
                cantidad: 5,
                stockMinimo: 2,
                precio: 120.00,
                descripcion: 'Set completo de ollas y sartenes',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 11,
                codigo: 'UACE001',
                nombre: 'Soporte para ollas',
                categoria: 'Accesorios',
                cantidad: 22,
                stockMinimo: 10,
                precio: 12.00,
                descripcion: 'Soporte protector de ollas',
                fechaCreacion: new Date().toISOString()
            },
            {
                id: 12,
                codigo: 'UACE002',
                nombre: 'Agarraderas de cocina (par)',
                categoria: 'Accesorios',
                cantidad: 16,
                stockMinimo: 8,
                precio: 10.00,
                descripcion: 'Agarraderas resistentes al calor',
                fechaCreacion: new Date().toISOString()
            }
        ];
        localStorage.setItem('productos', JSON.stringify(productosIniciales));
    }

    // Movimientos iniciales
    if (!localStorage.getItem('movimientos')) {
        localStorage.setItem('movimientos', JSON.stringify([]));
    }
}

// ============================================================
// 3. FUNCIONES DE AUTENTICACIÓN
// ============================================================

/**
 * Maneja el login del usuario
 * Admin: requiere usuario Y contraseña
 * Empleado: solo requiere usuario (sin contraseña)
 */
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    let usuario = null;

    // Buscar usuario por nombre
    const usuarioEncontrado = usuarios.find(u => u.nombre === username);

    if (usuarioEncontrado) {
        // Si es administrador, requiere contraseña
        if (usuarioEncontrado.rol === 'administrador') {
            if (usuarioEncontrado.password === password) {
                usuario = usuarioEncontrado;
            }
        } 
        // Si es empleado, no requiere contraseña
        else if (usuarioEncontrado.rol === 'empleado') {
            usuario = usuarioEncontrado;
        }
    }

    if (usuario) {
        usuarioActual = usuario;
        localStorage.setItem('usuarioActual', JSON.stringify(usuario));

        document.getElementById('loginSection').classList.add('d-none');
        document.getElementById('mainApp').classList.remove('d-none');

        inicializarInterfaz();
    } else {
        if (usuarioEncontrado && usuarioEncontrado.rol === 'administrador') {
            alert('❌ Contraseña incorrecta para admin');
        } else {
            alert('❌ Usuario no encontrado\n\nCredenciales disponibles:\n- admin (requiere contraseña: 1234)\n- empleado1 (sin contraseña)\n- empleado2 (sin contraseña)');
        }
    }
});

/**
 * Cierra la sesión del usuario actual
 */
document.getElementById('logoutBtn').addEventListener('click', () => {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        usuarioActual = null;
        localStorage.removeItem('usuarioActual');

        document.getElementById('mainApp').classList.add('d-none');
        document.getElementById('loginSection').classList.remove('d-none');

        document.getElementById('loginForm').reset();
        document.getElementById('username').focus();
    }
});

// ============================================================
// 4. INICIALIZACIÓN DE INTERFAZ
// ============================================================

function inicializarInterfaz() {
    const userDisplay = document.getElementById('userDisplay');
    if (usuarioActual) {
        const rolDisplay = usuarioActual.rol === 'administrador' ? 'Administrador' : 'Empleado';
        userDisplay.innerHTML = `<i class="bi bi-person-circle"></i> ${usuarioActual.nombre} (${rolDisplay})`;
    }

    const adminMenu = document.getElementById('adminMenu');
    const empleadoMenu = document.getElementById('empleadoMenu');

    if (usuarioActual.rol === 'administrador') {
        adminMenu.classList.remove('d-none');
        empleadoMenu.classList.add('d-none');
        mostrarVista('dashboard');
    } else {
        adminMenu.classList.add('d-none');
        empleadoMenu.classList.remove('d-none');
        mostrarVista('inventario');
    }

    // Actualizar categorías dinámicamente
    actualizarSelectsCategorias();

    configurarNavegacion();
    configurarModalProducto();
    configurarModalEliminar();
    configurarModalEmpleado();

    cargarTablaInventario();
    if (usuarioActual.rol === 'administrador') {
        cargarTablaGestionProductos();
        cargarTablaGestionCategorias();
        cargarTablaGestionEmpleados();
    }

    cargarFormularioMovimientos();
    cargarDashboard();
}

/**
 * Configura los event listeners para navegación entre vistas
 */
function configurarNavegacion() {
    const botonesMenu = document.querySelectorAll('[data-view]');

    botonesMenu.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const vistaId = e.currentTarget.getAttribute('data-view');

            // Actualizar clase active en menú
            document.querySelectorAll('.list-group-item').forEach(item => {
                item.classList.remove('active');
            });
            e.currentTarget.classList.add('active');

            // Mostrar vista
            mostrarVista(vistaId);
        });
    });
}

/**
 * Muestra la vista especificada y oculta las demás
 */
function mostrarVista(vistaId) {
    document.querySelectorAll('.view-content').forEach(vista => {
        vista.classList.add('d-none');
    });

    const vista = document.getElementById(vistaId + 'View');
    if (vista) {
        vista.classList.remove('d-none');

        if (vistaId === 'inventario') {
            cargarTablaInventario();
        } else if (vistaId === 'gestionProductos') {
            cargarTablaGestionProductos();
        } else if (vistaId === 'gestionCategorias') {
            cargarTablaGestionCategorias();
        } else if (vistaId === 'gestionEmpleados') {
            cargarTablaGestionEmpleados();
        } else if (vistaId === 'historial') {
            cargarHistorial();
        } else if (vistaId === 'registrarMovimiento') {
            cargarFormularioMovimientos();
        } else if (vistaId === 'misMovimientos') {
            cargarMisMovimientos();
        } else if (vistaId === 'dashboard') {
            cargarDashboard();
        }
    }
}

// ============================================================
// 5. FUNCIONALIDAD DE PRODUCTOS
// ============================================================

/**
 * Obtiene todos los productos del localStorage
 * @returns {Array} Array de productos
 */
function obtenerProductos() {
    return JSON.parse(localStorage.getItem('productos') || '[]');
}

/**
 * Guarda los productos en localStorage
 * @param {Array} productos - Array de productos
 */
function guardarProductos(productos) {
    localStorage.setItem('productos', JSON.stringify(productos));
}

/**
 * Obtiene el siguiente ID de producto disponible
 * @returns {number} Siguiente ID
 */
function obtenerSiguienteIdProducto() {
    const productos = obtenerProductos();
    return productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
}

/**
 * Configura el modal para crear/editar productos
 */
function configurarModalProducto() {
    try {
        // Crear o recrear modal
        const modalEl = document.getElementById('modalProducto');
        if (!modalEl) {
            console.error('❌ Modal de producto no encontrado');
            return;
        }
        
        // Destruir instancia anterior si existe
        const instanciaAnterior = bootstrap.Modal.getInstance(modalEl);
        if (instanciaAnterior) {
            instanciaAnterior.dispose();
        }
        
        // Crear nueva instancia
        modalProducto = new bootstrap.Modal(modalEl);

        // Clonar formulario para remover listeners anteriores
        const formProducto = document.getElementById('formProducto');
        if (formProducto) {
            const formProductoNuevo = formProducto.cloneNode(true);
            formProducto.parentNode.replaceChild(formProductoNuevo, formProducto);
            
            const formProductoActual = document.getElementById('formProducto');
            formProductoActual.addEventListener('submit', guardarProducto);
        }

        // Configurar botón
        const btnNuevoProducto = document.getElementById('btnNuevoProducto');
        if (btnNuevoProducto) {
            // Remover listeners previos
            const btnClone = btnNuevoProducto.cloneNode(true);
            btnNuevoProducto.parentNode.replaceChild(btnClone, btnNuevoProducto);
            
            const btnActual = document.getElementById('btnNuevoProducto');
            btnActual.addEventListener('click', (e) => {
                e.preventDefault();
                productoEnEdicion = null;
                document.getElementById('modalProductoTitle').textContent = 'Nuevo Producto';
                const form = document.getElementById('formProducto');
                if (form) form.reset();
                document.getElementById('codigoProducto').focus();
                modalProducto.show();
            });
        }
    } catch (error) {
        console.error('❌ Error en configurarModalProducto():', error);
    }
}

/**
 * Guarda un producto nuevo o edita uno existente
 * @param {Event} e - Evento del formulario
 */
function guardarProducto(e) {
    e.preventDefault();

    const nombre = document.getElementById('nombreProducto').value.trim();
    const codigo = document.getElementById('codigoProducto').value.trim();
    const categoria = document.getElementById('categoriaProducto').value;
    const cantidad = parseInt(document.getElementById('cantidadProducto').value);
    const stockMinimo = parseInt(document.getElementById('stockMinimoProducto').value);
    const precio = parseFloat(document.getElementById('precioUnitarioProducto').value);
    const descripcion = document.getElementById('descripcionProducto').value.trim();

    // Validaciones
    if (!nombre || !codigo || !categoria) {
        alert('⚠️ Por favor completa todos los campos obligatorios');
        return;
    }

    if (cantidad < 0 || stockMinimo < 0 || precio < 0) {
        alert('⚠️ Los valores no pueden ser negativos');
        return;
    }

    let productos = obtenerProductos();

    // Validar código único (excepto en edición)
    if (!productoEnEdicion) {
        if (productos.some(p => p.codigo === codigo)) {
            alert('⚠️ Ya existe un producto con este código');
            return;
        }
    }

    if (productoEnEdicion) {
        // EDITAR producto existente
        const index = productos.findIndex(p => p.id === productoEnEdicion);
        if (index >= 0) {
            productos[index] = {
                ...productos[index],
                nombre,
                codigo,
                categoria,
                cantidad,
                stockMinimo,
                precio,
                descripcion
            };
        }
    } else {
        // CREAR nuevo producto
        const nuevoProducto = {
            id: obtenerSiguienteIdProducto(),
            codigo,
            nombre,
            categoria,
            cantidad,
            stockMinimo,
            precio,
            descripcion,
            fechaCreacion: new Date().toISOString()
        };
        productos.push(nuevoProducto);

        // Registrar movimiento de entrada inicial
        registrarMovimiento(
            nuevoProducto.id,
            nuevoProducto.nombre,
            'entrada',
            cantidad,
            `Producto creado en el sistema`
        );
    }

    guardarProductos(productos);
    alert('✅ Producto guardado correctamente');

    // Cerrar modal y recargar
    modalProducto.hide();
    document.getElementById('formProducto').reset();
    cargarTablaInventario();
    cargarTablaGestionProductos();
    cargarFormularioMovimientos();
    cargarDashboard();
}

/**
 * Edita un producto existente
 * @param {number} idProducto - ID del producto a editar
 */
function editarProducto(idProducto) {
    const productos = obtenerProductos();
    const producto = productos.find(p => p.id === idProducto);

    if (!producto) {
        alert('❌ Producto no encontrado');
        return;
    }

    // Rellenar formulario con datos del producto
    productoEnEdicion = idProducto;
    document.getElementById('modalProductoTitle').textContent = 'Editar Producto';
    document.getElementById('nombreProducto').value = producto.nombre;
    document.getElementById('codigoProducto').value = producto.codigo;
    document.getElementById('categoriaProducto').value = producto.categoria;
    document.getElementById('cantidadProducto').value = producto.cantidad;
    document.getElementById('stockMinimoProducto').value = producto.stockMinimo;
    document.getElementById('precioUnitarioProducto').value = producto.precio;
    document.getElementById('descripcionProducto').value = producto.descripcion;

    modalProducto.show();
}

/**
 * Configura el modal para eliminar productos
 */
function configurarModalEliminar() {
    try {
        const modalEl = document.getElementById('modalEliminarProducto');
        if (!modalEl) {
            console.error('❌ Modal de eliminación no encontrado');
            return;
        }
        
        // Destruir instancia anterior si existe
        const instanciaAnterior = bootstrap.Modal.getInstance(modalEl);
        if (instanciaAnterior) {
            instanciaAnterior.dispose();
        }
        
        // Crear nueva instancia
        modalEliminar = new bootstrap.Modal(modalEl);

        // Configurar botón de confirmación
        const btnConfirmar = document.getElementById('btnConfirmarEliminacion');
        if (btnConfirmar) {
            const btnClone = btnConfirmar.cloneNode(true);
            btnConfirmar.parentNode.replaceChild(btnClone, btnConfirmar);
            
            const btnActual = document.getElementById('btnConfirmarEliminacion');
            btnActual.addEventListener('click', () => {
                confirmarEliminacion();
            });
        }
    } catch (error) {
        console.error('❌ Error en configurarModalEliminar():', error);
    }
}

/**
 * Prepara la eliminación de un producto
 * @param {number} idProducto - ID del producto a eliminar
 */
function prepararEliminacion(idProducto) {
    const productos = obtenerProductos();
    const producto = productos.find(p => p.id === idProducto);

    if (!producto) {
        alert('❌ Producto no encontrado');
        return;
    }

    productoAEliminar = idProducto;
    document.getElementById('mensajeEliminacion').innerHTML =
        `¿Deseas eliminar el producto <strong>${producto.nombre}</strong> (${producto.codigo})?`;

    modalEliminar.show();
}

/**
 * Confirma y ejecuta la eliminación de un producto
 */
function confirmarEliminacion() {
    if (!productoAEliminar) return;

    let productos = obtenerProductos();
    const producto = productos.find(p => p.id === productoAEliminar);

    productos = productos.filter(p => p.id !== productoAEliminar);
    guardarProductos(productos);

    // Registrar movimiento de eliminación
    registrarMovimiento(
        productoAEliminar,
        producto.nombre,
        'salida',
        producto.cantidad,
        `Producto eliminado del sistema`
    );

    alert('✅ Producto eliminado correctamente');
    modalEliminar.hide();
    cargarTablaGestionProductos();
    cargarTablaInventario();
    cargarFormularioMovimientos();
    cargarDashboard();
}

// ============================================================
// 6. TABLA DE INVENTARIO
// ============================================================

/**
 * Carga y muestra la tabla de inventario
 * Incluye búsqueda y filtrado por categoría
 */
function cargarTablaInventario() {
    const tablaInventario = document.getElementById('tablaInventario');
    const busqueda = document.getElementById('buscarProducto')?.value.toLowerCase() || '';
    const filtroCategoria = document.getElementById('filtroCategoria')?.value || '';

    let productos = obtenerProductos();

    // Filtrar por búsqueda
    if (busqueda) {
        productos = productos.filter(p =>
            p.nombre.toLowerCase().includes(busqueda) ||
            p.codigo.toLowerCase().includes(busqueda)
        );
    }

    // Filtrar por categoría
    if (filtroCategoria) {
        productos = productos.filter(p => p.categoria === filtroCategoria);
    }

    // Generar HTML de la tabla
    if (productos.length === 0) {
        tablaInventario.innerHTML = `
            <tr class="text-muted text-center">
                <td colspan="8">No hay productos</td>
            </tr>
        `;
        return;
    }

    tablaInventario.innerHTML = productos.map(p => {
        // Determinar estado del stock
        let estado = '';
        let badge = '';

        if (p.cantidad === 0) {
            estado = 'Sin Stock';
            badge = '<span class="badge badge-danger">Sin Stock</span>';
        } else if (p.cantidad <= p.stockMinimo) {
            estado = 'Bajo Stock';
            badge = '<span class="badge badge-warning">Bajo Stock</span>';
        } else {
            estado = 'Disponible';
            badge = '<span class="badge badge-success">Disponible</span>';
        }

        // Botones de acción según rol
        let botones = `
            <button class="btn btn-sm btn-info" onclick="verDetalleProducto(${p.id})">
                <i class="bi bi-eye"></i> Ver
            </button>
        `;

        if (usuarioActual.rol === 'administrador') {
            botones += `
                <button class="btn btn-sm btn-primary" onclick="editarProducto(${p.id})" data-bs-toggle="modal" data-bs-target="#modalProducto">
                    <i class="bi bi-pencil"></i> Editar
                </button>
                <button class="btn btn-sm btn-danger" onclick="prepararEliminacion(${p.id})">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
            `;
        }

        return `
            <tr>
                <td><strong>${p.codigo}</strong></td>
                <td>${p.nombre}</td>
                <td><span class="badge bg-secondary">${p.categoria}</span></td>
                <td><strong>${p.cantidad}</strong></td>
                <td>${p.stockMinimo}</td>
                <td>$${p.precio.toFixed(2)}</td>
                <td>${badge}</td>
                <td>${botones}</td>
            </tr>
        `;
    }).join('');
}

/**
 * Configura los event listeners para búsqueda y filtrado
 */
document.addEventListener('DOMContentLoaded', () => {
    const buscarProducto = document.getElementById('buscarProducto');
    const filtroCategoria = document.getElementById('filtroCategoria');

    if (buscarProducto) {
        buscarProducto.addEventListener('input', cargarTablaInventario);
    }

    if (filtroCategoria) {
        filtroCategoria.addEventListener('change', cargarTablaInventario);
    }
});

/**
 * Muestra un detalle del producto en un alert
 * @param {number} idProducto - ID del producto
 */
function verDetalleProducto(idProducto) {
    const productos = obtenerProductos();
    const p = productos.find(prod => prod.id === idProducto);

    if (!p) return;

    const valorTotal = (p.cantidad * p.precio).toFixed(2);

    alert(`
📦 DETALLE DEL PRODUCTO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Código: ${p.codigo}
Nombre: ${p.nombre}
Categoría: ${p.categoria}
Descripción: ${p.descripcion || 'Sin descripción'}

📊 INFORMACIÓN DE STOCK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Cantidad Actual: ${p.cantidad} unidades
Stock Mínimo: ${p.stockMinimo} unidades
Precio Unitario: $${p.precio.toFixed(2)}
Valor Total en Stock: $${valorTotal}

📅 FECHA DE CREACIÓN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${new Date(p.fechaCreacion).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })}
    `);
}

// ============================================================
// 7. TABLA DE GESTIÓN DE PRODUCTOS (ADMIN)
// ============================================================

function cargarTablaGestionProductos() {
    const tablaGestion = document.getElementById('tablaGestionProductos');
    const productos = obtenerProductos();

    if (productos.length === 0) {
        tablaGestion.innerHTML = `
            <tr class="text-muted text-center">
                <td colspan="7">No hay productos</td>
            </tr>
        `;
        return;
    }

    tablaGestion.innerHTML = productos.map(p => `
        <tr>
            <td><strong>${p.codigo}</strong></td>
            <td>${p.nombre}</td>
            <td><span class="badge bg-secondary">${p.categoria}</span></td>
            <td>${p.stockMinimo}</td>
            <td>$${p.precio.toFixed(2)}</td>
            <td>${new Date(p.fechaCreacion).toLocaleDateString('es-ES')}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editarProducto(${p.id})" data-bs-toggle="modal" data-bs-target="#modalProducto">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="prepararEliminacion(${p.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// ============================================================
// 7A. GESTIÓN DE CATEGORÍAS
// ============================================================

/**
 * Obtiene todas las categorías del localStorage
 * @returns {Array} Array de categorías
 */
function obtenerCategorias() {
    return JSON.parse(localStorage.getItem('categorias') || '[]');
}

/**
 * Guarda las categorías en localStorage
 * @param {Array} categorias - Array de categorías
 */
function guardarCategorias(categorias) {
    localStorage.setItem('categorias', JSON.stringify(categorias));
}

/**
 * Actualiza dinámicamente los select de categorías en la página
 */
function actualizarSelectsCategorias() {
    const categorias = obtenerCategorias();
    const selectIds = ['categoriaProducto', 'filtroCategoria'];

    selectIds.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const valorActual = select.value;
            
            // Reconstruir opciones
            if (selectId === 'categoriaProducto') {
                select.innerHTML = '<option value="">Seleccionar categoría...</option>' +
                    categorias.map(c => `<option value="${c}">${c}</option>`).join('');
            } else if (selectId === 'filtroCategoria') {
                select.innerHTML = '<option value="">Todas las categorías</option>' +
                    categorias.map(c => `<option value="${c}">${c}</option>`).join('');
            }
            
            select.value = valorActual;
        }
    });
}

/**
 * Agrega una nueva categoría
 * @param {string} nombreCategoria - Nombre de la categoría a agregar
 * @returns {boolean} True si se agregó correctamente
 */
function agregarCategoria(nombreCategoria) {
    const nombreLimpio = nombreCategoria.trim().toUpperCase();
    
    if (!nombreLimpio) {
        alert('⚠️ Por favor ingresa un nombre válido para la categoría');
        return false;
    }

    const categorias = obtenerCategorias();
    
    if (categorias.includes(nombreLimpio)) {
        alert('⚠️ Esta categoría ya existe');
        return false;
    }

    categorias.push(nombreLimpio);
    guardarCategorias(categorias);
    
    // Actualizar selects
    actualizarSelectsCategorias();
    
    // Actualizar tabla si está visible
    cargarTablaGestionCategorias();
    
    return true;
}

/**
 * Carga la tabla de gestión de categorías (admin)
 */
function cargarTablaGestionCategorias() {
    const tablaGestionCategorias = document.getElementById('tablaGestionCategorias');
    if (!tablaGestionCategorias) return;
    
    const categorias = obtenerCategorias();

    if (categorias.length === 0) {
        tablaGestionCategorias.innerHTML = `
            <tr class="text-muted text-center">
                <td colspan="3">No hay categorías registradas</td>
            </tr>
        `;
        return;
    }

    tablaGestionCategorias.innerHTML = categorias.map((cat, index) => `
        <tr>
            <td><strong>${index + 1}</strong></td>
            <td>${cat}</td>
            <td>
                <button class="btn btn-sm btn-danger" onclick="prepararEliminacionCategoria('${cat}')">
                    <i class="bi bi-trash"></i> Eliminar
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Prepara la eliminación de una categoría
 * @param {string} nombreCategoria - Nombre de la categoría a eliminar
 */
function prepararEliminacionCategoria(nombreCategoria) {
    if (confirm(`¿Deseas eliminar la categoría "${nombreCategoria}"? Esta acción no se puede deshacer.`)) {
        eliminarCategoria(nombreCategoria);
    }
}

/**
 * Elimina una categoría
 * @param {string} nombreCategoria - Nombre de la categoría a eliminar
 */
function eliminarCategoria(nombreCategoria) {
    const categorias = obtenerCategorias();
    const categoriasActualizadas = categorias.filter(c => c !== nombreCategoria);
    
    guardarCategorias(categoriasActualizadas);
    
    // Actualizar selects
    actualizarSelectsCategorias();
    
    // Recargar tabla
    cargarTablaGestionCategorias();
    
    alert('✅ Categoría eliminada correctamente');
}

// ============================================================
// 8. GESTIÓN DE EMPLEADOS (ADMIN)
// ============================================================

function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem('usuarios') || '[]');
}

function guardarUsuarios(usuarios) {
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

function obtenerSiguienteIdUsuario() {
    const usuarios = obtenerUsuarios();
    return usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
}

function configurarModalEmpleado() {
    try {
        // Crear o recrear modal
        const modalEl = document.getElementById('modalEmpleado');
        if (!modalEl) {
            console.error('❌ Modal de empleado no encontrado');
            return;
        }
        
        // Destruir instancia anterior si existe
        const instanciaAnterior = bootstrap.Modal.getInstance(modalEl);
        if (instanciaAnterior) {
            instanciaAnterior.dispose();
        }
        
        // Crear nueva instancia
        modalEmpleado = new bootstrap.Modal(modalEl);

        // Clonar formulario para remover listeners anteriores
        const formEmpleado = document.getElementById('formEmpleado');
        if (formEmpleado) {
            const formEmpleadoNuevo = formEmpleado.cloneNode(true);
            formEmpleado.parentNode.replaceChild(formEmpleadoNuevo, formEmpleado);
            
            const formEmpleadoActual = document.getElementById('formEmpleado');
            formEmpleadoActual.addEventListener('submit', guardarEmpleado);
        }

        // Configurar botón sin clonarlo
        const btnNuevoEmpleado = document.getElementById('btnNuevoEmpleado');
        if (btnNuevoEmpleado) {
            // Remover listeners previos
            const btnClone = btnNuevoEmpleado.cloneNode(true);
            btnNuevoEmpleado.parentNode.replaceChild(btnClone, btnNuevoEmpleado);
            
            const btnActual = document.getElementById('btnNuevoEmpleado');
            btnActual.addEventListener('click', (e) => {
                e.preventDefault();
                empleadoEnEdicion = null;
                document.getElementById('modalEmpleadoTitle').textContent = 'Nuevo Empleado';
                const form = document.getElementById('formEmpleado');
                if (form) form.reset();
                document.getElementById('nombreEmpleado').focus();
                modalEmpleado.show();
            });
        }
    } catch (error) {
        console.error('❌ Error en configurarModalEmpleado():', error);
    }
}

function guardarEmpleado(e) {
    e.preventDefault();

    try {
        const nombre = document.getElementById('nombreEmpleado').value.trim();
        const email = document.getElementById('emailEmpleado').value.trim();
        const password = document.getElementById('passwordEmpleado').value;
        const rol = document.getElementById('rolEmpleado').value;

        // Validaciones claras
        if (!nombre || nombre === '') {
            alert('⚠️ Por favor ingresa un nombre de usuario');
            return;
        }

        if (!email || email === '') {
            alert('⚠️ Por favor ingresa un email');
            return;
        }

        if (!rol || rol === '') {
            alert('⚠️ Por favor selecciona un rol');
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            alert('⚠️ Por favor ingresa un email válido (ej: usuario@empresa.com)');
            return;
        }

        let usuarios = obtenerUsuarios();

        // Validar nombre único solo si es nuevo empleado
        if (!empleadoEnEdicion) {
            if (usuarios.some(u => u.nombre === nombre)) {
                alert('⚠️ Ya existe un usuario con este nombre');
                return;
            }
        }

        if (empleadoEnEdicion) {
            // EDITAR
            const index = usuarios.findIndex(u => u.id === empleadoEnEdicion);
            if (index >= 0) {
                usuarios[index] = {
                    ...usuarios[index],
                    nombre,
                    email,
                    rol,
                    password: password || null
                };
                console.log('✅ Empleado actualizado:', usuarios[index]);
            }
        } else {
            // CREAR NUEVO
            const nuevoUsuario = {
                id: obtenerSiguienteIdUsuario(),
                nombre,
                password: password || null,
                rol,
                email,
                fechaCreacion: new Date().toISOString()
            };
            usuarios.push(nuevoUsuario);
            console.log('✅ Nuevo empleado creado:', nuevoUsuario);
        }

        guardarUsuarios(usuarios);
        console.log('✅ Empleados guardados en localStorage');
        alert('✅ Empleado guardado correctamente');

        // Cerrar modal
        if (modalEmpleado) {
            modalEmpleado.hide();
        }
        
        // Resetear formulario
        const form = document.getElementById('formEmpleado');
        if (form) form.reset();
        
        // Recargar tabla
        cargarTablaGestionEmpleados();
        empleadoEnEdicion = null;
        
    } catch (error) {
        console.error('❌ Error al guardar empleado:', error);
        alert('❌ Error al guardar el empleado: ' + error.message);
    }
}

function editarEmpleado(idEmpleado) {
    const usuarios = obtenerUsuarios();
    const usuario = usuarios.find(u => u.id === idEmpleado);

    if (!usuario) {
        alert('❌ Empleado no encontrado');
        return;
    }

    empleadoEnEdicion = idEmpleado;
    document.getElementById('modalEmpleadoTitle').textContent = 'Editar Empleado';
    document.getElementById('nombreEmpleado').value = usuario.nombre;
    document.getElementById('emailEmpleado').value = usuario.email;
    document.getElementById('passwordEmpleado').value = usuario.password || '';
    document.getElementById('rolEmpleado').value = usuario.rol;

    modalEmpleado.show();
}

function prepararEliminacionEmpleado(idEmpleado) {
    const usuarios = obtenerUsuarios();
    const usuario = usuarios.find(u => u.id === idEmpleado);

    if (!usuario) {
        alert('❌ Empleado no encontrado');
        return;
    }

    if (usuario.id === usuarioActual.id) {
        alert('⚠️ No puedes eliminarte a ti mismo');
        return;
    }

    empleadoAEliminar = idEmpleado;

    if (confirm(`¿Deseas eliminar al empleado ${usuario.nombre}? Esta acción no se puede deshacer.`)) {
        confirmarEliminacionEmpleado();
    }
}

function confirmarEliminacionEmpleado() {
    if (!empleadoAEliminar) return;

    let usuarios = obtenerUsuarios();
    usuarios = usuarios.filter(u => u.id !== empleadoAEliminar);
    guardarUsuarios(usuarios);

    alert('✅ Empleado eliminado correctamente');
    cargarTablaGestionEmpleados();
}

function cargarTablaGestionEmpleados() {
    const tablaEmpleados = document.getElementById('tablaGestionEmpleados');
    const usuarios = obtenerUsuarios();

    if (usuarios.length === 0) {
        tablaEmpleados.innerHTML = `
            <tr class="text-muted text-center">
                <td colspan="6">No hay empleados</td>
            </tr>
        `;
        return;
    }

    tablaEmpleados.innerHTML = usuarios.map(u => {
        const rolBadge = u.rol === 'administrador' 
            ? '<span class="badge bg-danger">Admin</span>' 
            : '<span class="badge bg-info">Empleado</span>';

        return `
            <tr>
                <td>${u.id}</td>
                <td><strong>${u.nombre}</strong></td>
                <td>${u.email}</td>
                <td>${rolBadge}</td>
                <td>${new Date(u.fechaCreacion).toLocaleDateString('es-ES')}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editarEmpleado(${u.id})" data-bs-toggle="modal" data-bs-target="#modalEmpleado">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="prepararEliminacionEmpleado(${u.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// ============================================================
// 9. SISTEMA DE MOVIMIENTOS
// ============================================================

/**
 * Obtiene todos los movimientos del localStorage
 * @returns {Array} Array de movimientos
 */
function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem('movimientos') || '[]');
}

/**
 * Guarda los movimientos en localStorage
 * @param {Array} movimientos - Array de movimientos
 */
function guardarMovimientos(movimientos) {
    localStorage.setItem('movimientos', JSON.stringify(movimientos));
}

/**
 * Registra un movimiento en el historial y actualiza el stock
 * @param {number} idProducto - ID del producto
 * @param {string} nombreProducto - Nombre del producto
 * @param {string} tipoMovimiento - 'entrada' o 'salida'
 * @param {number} cantidad - Cantidad del movimiento
 * @param {string} descripcion - Descripción del movimiento
 */
function registrarMovimiento(idProducto, nombreProducto, tipoMovimiento, cantidad, descripcion) {
    // Actualizar cantidad en productos
    let productos = obtenerProductos();
    const producto = productos.find(p => p.id === idProducto);

    if (producto) {
        if (tipoMovimiento === 'entrada') {
            producto.cantidad += cantidad;
        } else if (tipoMovimiento === 'salida') {
            producto.cantidad = Math.max(0, producto.cantidad - cantidad);
        }
        guardarProductos(productos);
    }

    // Registrar en historial
    const movimiento = {
        id: Date.now(),
        idProducto,
        nombreProducto,
        tipoMovimiento,
        cantidad,
        descripcion,
        usuario: usuarioActual.nombre,
        rol: usuarioActual.rol,
        fecha: new Date().toISOString()
    };

    const movimientos = obtenerMovimientos();
    movimientos.push(movimiento);
    guardarMovimientos(movimientos);
}

/**
 * Configura los formularios para registrar movimientos (empleado)
 */
function cargarFormularioMovimientos() {
    const productos = obtenerProductos();
    const selectsProducto = ['productoEntrada', 'productoSalida'];

    selectsProducto.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const valor = select.value;
            select.innerHTML = '<option value="">Seleccionar producto...</option>' +
                productos.map(p => `<option value="${p.id}">${p.nombre} (Stock: ${p.cantidad})</option>`).join('');
            select.value = valor;
        }
    });

    // Formulario de entrada
    const formEntrada = document.getElementById('formEntrada');
    if (formEntrada) {
        // Clonar para remover listeners anteriores
        const formEntradaNuevo = formEntrada.cloneNode(true);
        formEntrada.parentNode.replaceChild(formEntradaNuevo, formEntrada);
        
        const formEntradaActual = document.getElementById('formEntrada');
        formEntradaActual.addEventListener('submit', (e) => {
            e.preventDefault();

            const idProductoVal = document.getElementById('productoEntrada').value;
            const cantidadVal = document.getElementById('cantidadEntrada').value;
            const observacion = document.getElementById('observacionEntrada').value.trim();

            // Validación simple y directa
            if (!idProductoVal || idProductoVal === '') {
                alert('⚠️ Por favor selecciona un producto');
                return;
            }

            if (!cantidadVal || cantidadVal === '') {
                alert('⚠️ Por favor ingresa una cantidad');
                return;
            }

            const idProducto = parseInt(idProductoVal);
            const cantidad = parseInt(cantidadVal);

            if (isNaN(cantidad) || cantidad <= 0) {
                alert('⚠️ La cantidad debe ser un número mayor a 0');
                return;
            }

            const producto = productos.find(p => p.id === idProducto);
            if (!producto) {
                alert('❌ Producto no encontrado');
                return;
            }

            registrarMovimiento(idProducto, producto.nombre, 'entrada', cantidad, observacion || 'Compra de producto');

            alert('✅ Entrada registrada correctamente');
            formEntradaActual.reset();
            cargarTablaInventario();
            cargarMisMovimientos();
            cargarDashboard();
        });
    }

    // Formulario de salida
    const formSalida = document.getElementById('formSalida');
    if (formSalida) {
        // Clonar para remover listeners anteriores
        const formSalidaNuevo = formSalida.cloneNode(true);
        formSalida.parentNode.replaceChild(formSalidaNuevo, formSalida);
        
        const formSalidaActual = document.getElementById('formSalida');
        formSalidaActual.addEventListener('submit', (e) => {
            e.preventDefault();

            const idProductoVal = document.getElementById('productoSalida').value;
            const cantidadVal = document.getElementById('cantidadSalida').value;
            const motivoVal = document.getElementById('motivoSalida').value;
            const observacion = document.getElementById('observacionSalida').value.trim();

            // Validación simple y directa
            if (!idProductoVal || idProductoVal === '') {
                alert('⚠️ Por favor selecciona un producto');
                return;
            }

            if (!cantidadVal || cantidadVal === '') {
                alert('⚠️ Por favor ingresa una cantidad');
                return;
            }

            if (!motivoVal || motivoVal === '') {
                alert('⚠️ Por favor selecciona un motivo');
                return;
            }

            const idProducto = parseInt(idProductoVal);
            const cantidad = parseInt(cantidadVal);

            if (isNaN(cantidad) || cantidad <= 0) {
                alert('⚠️ La cantidad debe ser un número mayor a 0');
                return;
            }

            const producto = productos.find(p => p.id === idProducto);
            if (!producto) {
                alert('❌ Producto no encontrado');
                return;
            }

            if (producto.cantidad < cantidad) {
                alert(`❌ No hay suficiente stock. Disponible: ${producto.cantidad} unidades`);
                return;
            }

            registrarMovimiento(idProducto, producto.nombre, 'salida', cantidad, `${motivoVal}: ${observacion}`);

            alert('✅ Salida registrada correctamente');
            formSalidaActual.reset();
            cargarTablaInventario();
            cargarMisMovimientos();
            cargarDashboard();
        });
    }
}

/**
 * Carga el historial de movimientos (admin)
 */
function cargarHistorial() {
    const tablaHistorial = document.getElementById('tablaHistorial');
    let movimientos = obtenerMovimientos().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    // Aplicar filtros
    const tipoFiltro = document.getElementById('filtroTipoMovimiento')?.value;
    const fechaInicio = document.getElementById('filtroFechaInicio')?.value;
    const fechaFin = document.getElementById('filtroFechaFin')?.value;

    if (tipoFiltro) {
        movimientos = movimientos.filter(m => m.tipoMovimiento === tipoFiltro);
    }

    if (fechaInicio) {
        movimientos = movimientos.filter(m =>
            new Date(m.fecha).toDateString() >= new Date(fechaInicio).toDateString()
        );
    }

    if (fechaFin) {
        movimientos = movimientos.filter(m =>
            new Date(m.fecha).toDateString() <= new Date(fechaFin).toDateString()
        );
    }

    if (movimientos.length === 0) {
        tablaHistorial.innerHTML = `
            <tr class="text-muted text-center">
                <td colspan="6">No hay movimientos</td>
            </tr>
        `;
        return;
    }

    tablaHistorial.innerHTML = movimientos.map(m => {
        const tipoClass = m.tipoMovimiento === 'entrada' ? 'success' : 'danger';
        const tipoTexto = m.tipoMovimiento === 'entrada' ? '📥 Entrada' : '📤 Salida';

        return `
            <tr>
                <td>${new Date(m.fecha).toLocaleDateString('es-ES')} ${new Date(m.fecha).toLocaleTimeString('es-ES')}</td>
                <td>${m.usuario}</td>
                <td>${m.nombreProducto}</td>
                <td><span class="badge bg-${tipoClass}">${tipoTexto}</span></td>
                <td><strong>${m.cantidad}</strong></td>
                <td>${m.descripcion}</td>
            </tr>
        `;
    }).join('');
}

/**
 * Configura los filtros del historial
 */
document.addEventListener('DOMContentLoaded', () => {
    const filtroTipo = document.getElementById('filtroTipoMovimiento');
    const filtroFechaInicio = document.getElementById('filtroFechaInicio');
    const filtroFechaFin = document.getElementById('filtroFechaFin');

    if (filtroTipo) {
        filtroTipo.addEventListener('change', cargarHistorial);
    }
    if (filtroFechaInicio) {
        filtroFechaInicio.addEventListener('change', cargarHistorial);
    }
    if (filtroFechaFin) {
        filtroFechaFin.addEventListener('change', cargarHistorial);
    }

    // Botón limpiar historial
    const btnLimpiar = document.getElementById('btnLimpiarHistorial');
    if (btnLimpiar) {
        btnLimpiar.addEventListener('click', () => {
            if (confirm('⚠️ ¿Deseas eliminar TODOS los movimientos del historial? Esta acción no se puede deshacer.')) {
                localStorage.setItem('movimientos', JSON.stringify([]));
                alert('✅ Historial eliminado');
                cargarHistorial();
                cargarDashboard();
            }
        });
    }
});

/**
 * Carga los movimientos del usuario actual (empleado)
 */
function cargarMisMovimientos() {
    const tablaMis = document.getElementById('tablaMisMovimientos');
    let movimientos = obtenerMovimientos()
        .filter(m => m.usuario === usuarioActual.nombre)
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    if (movimientos.length === 0) {
        tablaMis.innerHTML = `
            <tr class="text-muted text-center">
                <td colspan="5">No has registrado movimientos</td>
            </tr>
        `;
        return;
    }

    tablaMis.innerHTML = movimientos.map(m => {
        const tipoClass = m.tipoMovimiento === 'entrada' ? 'success' : 'danger';
        const tipoTexto = m.tipoMovimiento === 'entrada' ? '📥 Entrada' : '📤 Salida';

        return `
            <tr>
                <td>${new Date(m.fecha).toLocaleDateString('es-ES')} ${new Date(m.fecha).toLocaleTimeString('es-ES')}</td>
                <td>${m.nombreProducto}</td>
                <td><span class="badge bg-${tipoClass}">${tipoTexto}</span></td>
                <td><strong>${m.cantidad}</strong></td>
                <td>${m.descripcion}</td>
            </tr>
        `;
    }).join('');
}

// ============================================================
// 10. DASHBOARD Y ESTADÍSTICAS (ADMIN)
// ============================================================

/**
 * Carga y actualiza el dashboard con estadísticas
 */
function cargarDashboard() {
    const productos = obtenerProductos();
    const movimientos = obtenerMovimientos();

    // Calcular estadísticas básicas
    const totalProductos = productos.length;
    const bajoStock = productos.filter(p => p.cantidad <= p.stockMinimo).length;
    const totalMovimientos = movimientos.length;
    const valorTotalStock = productos.reduce((sum, p) => sum + (p.cantidad * p.precio), 0);

    // Calcular estadísticas de compras y ventas
    const entradas = movimientos.filter(m => m.tipoMovimiento === 'entrada');
    const salidas = movimientos.filter(m => m.tipoMovimiento === 'salida');

    const totalCompras = entradas.reduce((sum, m) => sum + m.cantidad, 0);
    const totalVentas = salidas.reduce((sum, m) => sum + m.cantidad, 0);

    // Calcular valor de compras y ventas estimado
    let valorComprasEstimado = 0;
    let valorVentasEstimado = 0;

    entradas.forEach(m => {
        const producto = productos.find(p => p.id === m.idProducto);
        if (producto) {
            valorComprasEstimado += m.cantidad * producto.precio;
        }
    });

    salidas.forEach(m => {
        const producto = productos.find(p => p.id === m.idProducto);
        if (producto) {
            valorVentasEstimado += m.cantidad * producto.precio;
        }
    });

    // Actualizar tarjetas de estadísticas básicas
    document.getElementById('totalProductos').textContent = totalProductos;
    document.getElementById('bajoStock').textContent = bajoStock;
    document.getElementById('totalMovimientos').textContent = totalMovimientos;
    document.getElementById('valorStock').textContent = '$' + valorTotalStock.toFixed(2);

    // Actualizar tarjetas de compras y ventas
    document.getElementById('totalCompras').textContent = totalCompras + ' unidades';
    document.getElementById('totalVentas').textContent = totalVentas + ' unidades';
    document.getElementById('valorCompras').textContent = '$' + valorComprasEstimado.toFixed(2);
    document.getElementById('valorVentas').textContent = '$' + valorVentasEstimado.toFixed(2);

    // Productos sin stock
    const productosSinStock = productos.filter(p => p.cantidad === 0);
    const listaSinStock = document.getElementById('productosSinStock');

    if (productosSinStock.length === 0) {
        listaSinStock.innerHTML = '<li class="list-group-item text-success"><i class="bi bi-check-circle"></i> ¡Todos los productos tienen stock!</li>';
    } else {
        listaSinStock.innerHTML = productosSinStock.map(p =>
            `<li class="list-group-item"><i class="bi bi-exclamation-circle text-danger"></i> ${p.nombre} (${p.codigo})</li>`
        ).join('');
    }

    // Últimos movimientos (últimos 5)
    const ultimosMov = movimientos.slice(-5).reverse();
    const listaMovimientos = document.getElementById('ultimosMovimientos');

    if (ultimosMov.length === 0) {
        listaMovimientos.innerHTML = '<li class="list-group-item text-muted">Sin movimientos registrados</li>';
    } else {
        listaMovimientos.innerHTML = ultimosMov.map(m => {
            const icono = m.tipoMovimiento === 'entrada' ? '📥' : '📤';
            return `
                <li class="list-group-item">
                    ${icono} <strong>${m.nombreProducto}</strong><br>
                    <small class="text-muted">${m.usuario} - ${new Date(m.fecha).toLocaleTimeString('es-ES')}</small>
                </li>
            `;
        }).join('');
    }
}

// ============================================================
// 11. INICIALIZACIÓN GENERAL
// ============================================================

/**
 * Ejecuta al cargar la página
 */
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar datos de demostración
    inicializarDatos();

    // Configurar formulario de nueva categoría
    const formNuevaCategoria = document.getElementById('formNuevaCategoria');
    const modalNuevaCategoriaBoot = new bootstrap.Modal(document.getElementById('modalNuevaCategoria'));
    
    if (formNuevaCategoria) {
        formNuevaCategoria.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombreCategoria = document.getElementById('nombreCategoria').value;
            
            if (agregarCategoria(nombreCategoria)) {
                alert('✅ Categoría creada correctamente');
                formNuevaCategoria.reset();
                // Cerrar modal de forma segura
                modalNuevaCategoriaBoot.hide();
            }
        });
    }

    // Verificar si hay usuario autenticado
    const usuarioGuardado = localStorage.getItem('usuarioActual');
    if (usuarioGuardado) {
        usuarioActual = JSON.parse(usuarioGuardado);
        document.getElementById('loginSection').classList.add('d-none');
        document.getElementById('mainApp').classList.remove('d-none');
        inicializarInterfaz();
    }
});
