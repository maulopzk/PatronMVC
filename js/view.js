// =============================================================
//  VIEW.JS — Rey Enigma Autopartes
//  RESPONSABILIDAD: Todo lo que el usuario VE en pantalla.
//  Solo dibuja HTML. No guarda datos ni decide lógica.
// =============================================================

const View = {

    // ══════════════════════════════════════════════════════════
    //  NAVEGACIÓN Y MODALES
    // ══════════════════════════════════════════════════════════

    // Cambia la pestaña activa en el sidebar y en el contenido
    mostrarTab(nombreTab) {
        // Quitar clase activa de todos los botones y secciones
        document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(sec => sec.classList.remove('active'));

        // Activar el botón y la sección correcta
        const boton   = document.querySelector(`[data-tab="${nombreTab}"]`);
        const seccion = document.getElementById(`${nombreTab}-tab`);
        if (boton)   boton.classList.add('active');
        if (seccion) seccion.classList.add('active');

        // Actualizar el título del header
        document.querySelector('.page-title').textContent =
            boton ? boton.querySelector('span').textContent : 'Dashboard';
    },

    // Abre un modal por su ID
    abrirModal(idModal) {
        document.getElementById(idModal).classList.add('active');
    },

    // Cierra un modal por su ID y limpia su formulario
    cerrarModal(idModal) {
        const modal = document.getElementById(idModal);
        modal.classList.remove('active');
        const form = modal.querySelector('form');
        if (form) form.reset();
    },

    // Muestra una notificación tipo "toast" en la pantalla
    mostrarToast(mensaje, tipo = 'success') {
        const toast = document.getElementById('toast');
        const icono = toast.querySelector('i');
        document.getElementById('toast-message').textContent = mensaje;

        // Cambiar ícono según el tipo
        icono.className = tipo === 'error'
            ? 'fas fa-times-circle'
            : 'fas fa-check-circle';

        toast.classList.add('active');
        setTimeout(() => toast.classList.remove('active'), 3000);
    },

    // ══════════════════════════════════════════════════════════
    //  DASHBOARD
    // ══════════════════════════════════════════════════════════

    actualizarContadores(totalClientes, totalVehiculos, ordenesActivas, stockBajo) {
        document.getElementById('total-clientes').textContent  = totalClientes;
        document.getElementById('total-vehiculos').textContent = totalVehiculos;
        document.getElementById('ordenes-activas').textContent = ordenesActivas;
        document.getElementById('stock-bajo').textContent      = stockBajo;
    },

    renderizarOrdenesRecientes(ordenes) {
        const contenedor = document.getElementById('recent-orders-list');
        if (ordenes.length === 0) {
            contenedor.innerHTML = '<p class="empty-state">No hay órdenes recientes</p>';
            return;
        }
        // Mostrar las últimas 5 órdenes
        contenedor.innerHTML = ordenes.slice(-5).reverse().map(o => `
            <div class="order-item">
                <span class="order-id">#${o.id}</span>
                <span class="order-status status-${o.estado.toLowerCase()}">${o.estado}</span>
                <span class="order-date">${o.fecha}</span>
            </div>
        `).join('');
    },

    renderizarAlertasStock(repuestosBajos) {
        const contenedor = document.getElementById('stock-alerts-list');
        if (repuestosBajos.length === 0) {
            contenedor.innerHTML = '<p class="empty-state">No hay alertas de stock</p>';
            return;
        }
        contenedor.innerHTML = repuestosBajos.map(r => `
            <div class="alert-item">
                <i class="fas fa-exclamation-triangle"></i>
                <span>${r.nombre}</span>
                <span class="stock-badge">${r.stock} unidades</span>
            </div>
        `).join('');
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE CLIENTES
    // ══════════════════════════════════════════════════════════

    renderizarTablaClientes(clientes) {
        const tbody = document.getElementById('clientes-table-body');
        if (clientes.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No hay clientes registrados</td></tr>';
            return;
        }
        tbody.innerHTML = clientes.map(c => `
            <tr>
                <td>${c.id}</td>
                <td>${c.nombre}</td>
                <td>${c.apellido}</td>
                <td>${c.telefono}</td>
                <td>${c.email || '—'}</td>
                <td>${c.direccion || '—'}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarCliente(${c.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE VEHÍCULOS
    // ══════════════════════════════════════════════════════════

    renderizarTablaVehiculos(vehiculos, fnNombreCliente) {
        const tbody = document.getElementById('vehiculos-table-body');
        if (vehiculos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No hay vehículos registrados</td></tr>';
            return;
        }
        tbody.innerHTML = vehiculos.map(v => `
            <tr>
                <td>${v.id}</td>
                <td>${v.marca}</td>
                <td>${v.modelo}</td>
                <td>${v.año || '—'}</td>
                <td>${v.placa}</td>
                <td>${v.color || '—'}</td>
                <td>${fnNombreCliente(v.cliente_id)}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarVehiculo(${v.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE ÓRDENES
    // ══════════════════════════════════════════════════════════

    renderizarTablaOrdenes(ordenes, fnNombreCliente) {
        const tbody = document.getElementById('ordenes-table-body');
        if (ordenes.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No hay órdenes registradas</td></tr>';
            return;
        }
        tbody.innerHTML = ordenes.map(o => `
            <tr>
                <td>${o.id}</td>
                <td>#${o.vehiculo_id}</td>
                <td>${fnNombreCliente(o.vehiculo_id)}</td>
                <td>${o.fecha}</td>
                <td><span class="status-badge status-${o.estado.toLowerCase()}">${o.estado}</span></td>
                <td>$${o.total.toFixed(2)}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarOrden(${o.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE DETALLES
    // ══════════════════════════════════════════════════════════

    renderizarTablaDetalles(detalles) {
        const tbody = document.getElementById('detalles-table-body');
        if (detalles.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No hay detalles registrados</td></tr>';
            return;
        }
        tbody.innerHTML = detalles.map(d => `
            <tr>
                <td>${d.id}</td>
                <td>${d.otid}</td>
                <td>${d.repuesto_id || '—'}</td>
                <td>${d.descripcion_servicio}</td>
                <td>${d.cantidad}</td>
                <td>$${d.precio_unitario.toFixed(2)}</td>
                <td>$${d.subtotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarDetalle(${d.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE REPUESTOS
    // ══════════════════════════════════════════════════════════

    renderizarTablaRepuestos(repuestos) {
        const tbody = document.getElementById('repuestos-table-body');
        if (repuestos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No hay repuestos registrados</td></tr>';
            return;
        }
        tbody.innerHTML = repuestos.map(r => `
            <tr>
                <td>${r.id}</td>
                <td>${r.nombre}</td>
                <td>${r.descripcion || '—'}</td>
                <td>$${r.precio.toFixed(2)}</td>
                <td class="${r.stock < 5 ? 'stock-low' : ''}">${r.stock}</td>
                <td>${r.proveedor || '—'}</td>
                <td>
                    <button class="btn btn-secondary btn-sm"
                            onclick="app.abrirStockModal(${r.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarRepuesto(${r.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    // Pre-llena el modal de stock con los datos del repuesto
    llenarModalStock(repuesto) {
        document.getElementById('stock-repuesto-id').value = repuesto.id;
        document.getElementById('stock-nombre').value      = repuesto.nombre;
        document.getElementById('stock-cantidad').value    = repuesto.stock;
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE EMPLEADOS
    // ══════════════════════════════════════════════════════════

    renderizarTablaEmpleados(empleados) {
        const tbody = document.getElementById('empleados-table-body');
        if (empleados.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No hay empleados registrados</td></tr>';
            return;
        }
        tbody.innerHTML = empleados.map(e => `
            <tr>
                <td>${e.id}</td>
                <td>${e.nombre}</td>
                <td>${e.apellido}</td>
                <td>${e.puesto}</td>
                <td>${e.telefono || '—'}</td>
                <td>${e.email || '—'}</td>
                <td>${e.fecha_ingreso}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarEmpleado(${e.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE COTIZACIONES
    // ══════════════════════════════════════════════════════════

    renderizarTablaCotizaciones(cotizaciones, fnNombreCliente, vehiculos) {
        const tbody = document.getElementById('cotizaciones-table-body');
        if (cotizaciones.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No hay cotizaciones registradas</td></tr>';
            return;
        }
        tbody.innerHTML = cotizaciones.map(c => {
            const v = vehiculos.find(v => v.id === c.vehiculo_id);
            const vehiculoTexto = v ? `${v.marca} ${v.modelo}` : 'N/A';
            return `
            <tr>
                <td>${c.id}</td>
                <td>${fnNombreCliente(c.vehiculo_id)}</td>
                <td>${vehiculoTexto}</td>
                <td>${c.fecha}</td>
                <td><span class="status-badge">${c.estado}</span></td>
                <td>$${c.total_estimado.toFixed(2)}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarCotizacion(${c.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>`;
        }).join('');
    },

    // ══════════════════════════════════════════════════════════
    //  TABLA DE MECÁNICOS (ASIGNACIONES)
    // ══════════════════════════════════════════════════════════

    renderizarTablaMecanicos(mecanicos, fnNombreEmpleado) {
        const tbody = document.getElementById('mecanicos-table-body');
        if (mecanicos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No hay asignaciones registradas</td></tr>';
            return;
        }
        tbody.innerHTML = mecanicos.map(m => `
            <tr>
                <td>${m.id}</td>
                <td>${m.otid}</td>
                <td>${fnNombreEmpleado(m.empleado_id)}</td>
                <td>${m.rol}</td>
                <td>${m.horas_trabajadas}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                            onclick="app.eliminarMecanico(${m.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },
};
