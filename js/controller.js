

const Controller = {


    init() {
        this._configurarNavegacion();
        this._configurarMenuToggle();
        this.actualizarDashboard();
        console.log('Iniciado de forma correcta');
    },

    _configurarNavegacion() {
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.getAttribute('data-tab');
                View.mostrarTab(tab);
                this._refrescarTabActual(tab);
            });
        });
    },


    _configurarMenuToggle() {
        document.querySelector('.menu-toggle').addEventListener('click', () => {
            document.querySelector('.sidebar').classList.toggle('open');
        });
    },


    _refrescarTabActual(tab) {
        switch (tab) {
            case 'clientes':     this._renderClientes();     break;
            case 'vehiculos':    this._renderVehiculos();    break;
            case 'ordenes':      this._renderOrdenes();      break;
            case 'detalles':     this._renderDetalles();     break;
            case 'repuestos':    this._renderRepuestos();    break;
            case 'empleados':    this._renderEmpleados();    break;
            case 'cotizaciones': this._renderCotizaciones(); break;
            case 'mecanicos':    this._renderMecanicos();    break;
            case 'dashboard':    this.actualizarDashboard(); break;
        }
    },



    showModal(idModal) {
        View.abrirModal(idModal);
    },

    closeModal(idModal) {
        View.cerrarModal(idModal);
    },

    actualizarDashboard() {
        View.actualizarContadores(
            Model.obtenerClientes().length,
            Model.obtenerVehiculos().length,
            Model.contarOrdenesActivas(),
            Model.obtenerRepuestosBajoStock().length
        );
        View.renderizarOrdenesRecientes(Model.obtenerOrdenes());
        View.renderizarAlertasStock(Model.obtenerRepuestosBajoStock());
    },



    guardarCliente(evento) {
        evento.preventDefault(); // Evita que la página se recargue
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarCliente(datos);
        View.cerrarModal('cliente-modal');
        this._renderClientes();
        this.actualizarDashboard();
        View.mostrarToast('Cliente guardado correctamente');
    },

    eliminarCliente(id) {
        if (!confirm('¿Eliminar este cliente?')) return;
        Model.eliminarCliente(id);
        this._renderClientes();
        this.actualizarDashboard();
        View.mostrarToast('Cliente eliminado');
    },

    _renderClientes() {
        View.renderizarTablaClientes(Model.obtenerClientes());
    },


    guardarVehiculo(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarVehiculo(datos);
        View.cerrarModal('vehiculo-modal');
        this._renderVehiculos();
        this.actualizarDashboard();
        View.mostrarToast('Vehículo guardado correctamente');
    },

    eliminarVehiculo(id) {
        if (!confirm('¿Eliminar este vehículo?')) return;
        Model.eliminarVehiculo(id);
        this._renderVehiculos();
        this.actualizarDashboard();
        View.mostrarToast('Vehículo eliminado');
    },

    _renderVehiculos() {
        View.renderizarTablaVehiculos(
            Model.obtenerVehiculos(),
            (clienteId) => {
                const c = Model.obtenerClientes().find(c => c.id === clienteId);
                return c ? `${c.nombre} ${c.apellido}` : 'N/A';
            }
        );
    },


    guardarOrden(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarOrden(datos);
        View.cerrarModal('orden-modal');
        this._renderOrdenes();
        this.actualizarDashboard();
        View.mostrarToast('Orden creada correctamente');
    },

    eliminarOrden(id) {
        if (!confirm('¿Eliminar esta orden?')) return;
        Model.eliminarOrden(id);
        this._renderOrdenes();
        this.actualizarDashboard();
        View.mostrarToast('Orden eliminada');
    },

    _renderOrdenes() {
        View.renderizarTablaOrdenes(
            Model.obtenerOrdenes(),
            (vehiculoId) => Model.nombreClienteDeVehiculo(vehiculoId)
        );
    },


    guardarDetalle(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarDetalle(datos);
        View.cerrarModal('detalle-modal');
        this._renderDetalles();
        View.mostrarToast('Detalle agregado correctamente');
    },

    eliminarDetalle(id) {
        if (!confirm('¿Eliminar este detalle?')) return;
        Model.eliminarDetalle(id);
        this._renderDetalles();
        View.mostrarToast('Detalle eliminado');
    },

    _renderDetalles() {
        View.renderizarTablaDetalles(Model.obtenerDetalles());
    },


    guardarRepuesto(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarRepuesto(datos);
        View.cerrarModal('repuesto-modal');
        this._renderRepuestos();
        this.actualizarDashboard();
        View.mostrarToast('Repuesto guardado correctamente');
    },

    eliminarRepuesto(id) {
        if (!confirm('¿Eliminar este repuesto?')) return;
        Model.eliminarRepuesto(id);
        this._renderRepuestos();
        this.actualizarDashboard();
        View.mostrarToast('Repuesto eliminado');
    },


    abrirStockModal(id) {
        const repuesto = Model.obtenerRepuestos().find(r => r.id === id);
        if (!repuesto) return;
        View.llenarModalStock(repuesto);
        View.abrirModal('stock-modal');
    },

    actualizarStock(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.actualizarStockRepuesto(Number(datos.repuesto_id), datos.stock);
        View.cerrarModal('stock-modal');
        this._renderRepuestos();
        this.actualizarDashboard();
        View.mostrarToast('Stock actualizado correctamente');
    },

    _renderRepuestos() {
        View.renderizarTablaRepuestos(Model.obtenerRepuestos());
    },



    guardarEmpleado(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarEmpleado(datos);
        View.cerrarModal('empleado-modal');
        this._renderEmpleados();
        View.mostrarToast('Empleado guardado correctamente');
    },

    eliminarEmpleado(id) {
        if (!confirm('¿Eliminar este empleado?')) return;
        Model.eliminarEmpleado(id);
        this._renderEmpleados();
        View.mostrarToast('Empleado eliminado');
    },

    _renderEmpleados() {
        View.renderizarTablaEmpleados(Model.obtenerEmpleados());
    },


    guardarCotizacion(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarCotizacion(datos);
        View.cerrarModal('cotizacion-modal');
        this._renderCotizaciones();
        View.mostrarToast('Cotización guardada correctamente');
    },

    eliminarCotizacion(id) {
        if (!confirm('¿Eliminar esta cotización?')) return;
        Model.eliminarCotizacion(id);
        this._renderCotizaciones();
        View.mostrarToast('Cotización eliminada');
    },

    _renderCotizaciones() {
        View.renderizarTablaCotizaciones(
            Model.obtenerCotizaciones(),
            (vehiculoId) => Model.nombreClienteDeVehiculo(vehiculoId),
            Model.obtenerVehiculos()
        );
    },

    guardarMecanico(evento) {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        Model.agregarMecanico(datos);
        View.cerrarModal('mecanico-modal');
        this._renderMecanicos();
        View.mostrarToast('Mecánico asignado correctamente');
    },

    eliminarMecanico(id) {
        if (!confirm('¿Eliminar esta asignación?')) return;
        Model.eliminarMecanico(id);
        this._renderMecanicos();
        View.mostrarToast('Asignación eliminada');
    },

    _renderMecanicos() {
        View.renderizarTablaMecanicos(
            Model.obtenerMecanicos(),
            (empleadoId) => Model.nombreEmpleado(empleadoId)
        );
    },
};

const app = Controller;

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});



Controller.login = function(username, password, recordar) {
    const usuario = Model.autenticar(username, password);
    if (!usuario) return false;         
    Model.guardarSesion(usuario, recordar);

    switch (usuario.rol) {
        case 'admin':
        case 'mecanico':
        case 'recepcion':
        default:
            window.location.href = 'index.html';
    }
    return true;
};

// cierra la sesion y vuelve al login
Controller.logout = function() {
    Model.cerrarSesion();
    window.location.href = 'login.html';
};

// si no hay sesion  manda al login
Controller.protegerRuta = function() {
    const sesion = Model.obtenerSesion();
    if (!sesion) {
        window.location.href = 'login.html';
        return;
    }
    // Mostrar nombre y rol en el sidebar
    const nameEl = document.querySelector('.user-name');
    const roleEl = document.querySelector('.user-role');
    const roles  = { admin: 'Administrador', mecanico: 'Mecánico', recepcion: 'Recepción' };
    if (nameEl) nameEl.textContent = sesion.nombre || sesion.usuario;
    if (roleEl) roleEl.textContent = roles[sesion.rol] || sesion.rol;
};
