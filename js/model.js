
const Model = {

    // ── CONTADORES DE ID ─────────────────────────────────────
    _nextId: {
        clientes:    1,
        vehiculos:   1,
        ordenes:     1,
        detalles:    1,
        repuestos:   1,
        empleados:   1,
        cotizaciones:1,
        mecanicos:   1,
    },

    // ── DATOS (arreglos que funcionan como "tablas") ──────────
    clientes:     [],
    vehiculos:    [],
    ordenes:      [],
    detalles:     [],
    repuestos:    [],
    empleados:    [],
    cotizaciones: [],
    mecanicos:    [],

    // ══════════════════════════════════════════════════════════
    //  CLIENTES
    // ══════════════════════════════════════════════════════════
    agregarCliente(datos) {
        const cliente = {
            id:        this._nextId.clientes++,
            nombre:    datos.nombre,
            apellido:  datos.apellido,
            telefono:  datos.telefono,
            email:     datos.email     || '',
            direccion: datos.direccion || '',
        };
        this.clientes.push(cliente);
        return cliente;
    },

    eliminarCliente(id) {
        this.clientes = this.clientes.filter(c => c.id !== id);
    },

    obtenerClientes() {
        return this.clientes;
    },

    agregarVehiculo(datos) {
        const vehiculo = {
            id:         this._nextId.vehiculos++,
            cliente_id: Number(datos.cliente_id),
            marca:      datos.marca,
            modelo:     datos.modelo,
            año:        datos.año    || '',
            placa:      datos.placa,
            color:      datos.color  || '',
        };
        this.vehiculos.push(vehiculo);
        return vehiculo;
    },

    eliminarVehiculo(id) {
        this.vehiculos = this.vehiculos.filter(v => v.id !== id);
    },

    obtenerVehiculos() {
        return this.vehiculos;
    },

    // Busca el nombre del cliente dueño de un vehículo
    nombreClienteDeVehiculo(vehiculo_id) {
        const v = this.vehiculos.find(v => v.id === vehiculo_id);
        if (!v) return 'N/A';
        const c = this.clientes.find(c => c.id === v.cliente_id);
        return c ? `${c.nombre} ${c.apellido}` : 'N/A';
    },

    agregarOrden(datos) {
        const orden = {
            id:           this._nextId.ordenes++,
            vehiculo_id:  Number(datos.vehiculo_id),
            fecha:        new Date().toLocaleDateString('es-MX'),
            estado:       'Pendiente',
            total:        0,
            observaciones: datos.observaciones || '',
        };
        this.ordenes.push(orden);
        return orden;
    },

    eliminarOrden(id) {
        this.ordenes = this.ordenes.filter(o => o.id !== id);
    },

    obtenerOrdenes() {
        return this.ordenes;
    },

    // Cuenta cuántas órdenes están activas (no terminadas)
    contarOrdenesActivas() {
        return this.ordenes.filter(o => o.estado !== 'Terminado').length;
    },

    agregarDetalle(datos) {
        const detalle = {
            id:                   this._nextId.detalles++,
            otid:                 Number(datos.otid),
            repuesto_id:          datos.repuesto_id ? Number(datos.repuesto_id) : null,
            descripcion_servicio: datos.descripcion_servicio,
            cantidad:             Number(datos.cantidad),
            precio_unitario:      Number(datos.precio_unitario),
            subtotal:             Number(datos.cantidad) * Number(datos.precio_unitario),
        };
        this.detalles.push(detalle);
        return detalle;
    },

    eliminarDetalle(id) {
        this.detalles = this.detalles.filter(d => d.id !== id);
    },

    obtenerDetalles() {
        return this.detalles;
    },


    agregarRepuesto(datos) {
        const repuesto = {
            id:          this._nextId.repuestos++,
            nombre:      datos.nombre,
            descripcion: datos.descripcion || '',
            precio:      Number(datos.precio),
            stock:       Number(datos.stock),
            proveedor:   datos.proveedor || '',
        };
        this.repuestos.push(repuesto);
        return repuesto;
    },

    actualizarStockRepuesto(id, nuevoStock) {
        const r = this.repuestos.find(r => r.id === id);
        if (r) r.stock = Number(nuevoStock);
    },

    eliminarRepuesto(id) {
        this.repuestos = this.repuestos.filter(r => r.id !== id);
    },

    obtenerRepuestos() {
        return this.repuestos;
    },

    // Repuestos con stock menor a 5 unidades
    obtenerRepuestosBajoStock() {
        return this.repuestos.filter(r => r.stock < 5);
    },


    agregarEmpleado(datos) {
        const empleado = {
            id:            this._nextId.empleados++,
            nombre:        datos.nombre,
            apellido:      datos.apellido,
            puesto:        datos.puesto,
            telefono:      datos.telefono     || '',
            email:         datos.email        || '',
            fecha_ingreso: new Date().toLocaleDateString('es-MX'),
        };
        this.empleados.push(empleado);
        return empleado;
    },

    eliminarEmpleado(id) {
        this.empleados = this.empleados.filter(e => e.id !== id);
    },

    obtenerEmpleados() {
        return this.empleados;
    },


    agregarCotizacion(datos) {
        const cotizacion = {
            id:              this._nextId.cotizaciones++,
            cliente_id:      Number(datos.cliente_id),
            vehiculo_id:     Number(datos.vehiculo_id),
            fecha:           new Date().toLocaleDateString('es-MX'),
            estado:          'Pendiente',
            total_estimado:  Number(datos.total_estimado),
            observaciones:   datos.observaciones || '',
        };
        this.cotizaciones.push(cotizacion);
        return cotizacion;
    },

    eliminarCotizacion(id) {
        this.cotizaciones = this.cotizaciones.filter(c => c.id !== id);
    },

    obtenerCotizaciones() {
        return this.cotizaciones;
    },


    agregarMecanico(datos) {
        const asignacion = {
            id:               this._nextId.mecanicos++,
            otid:             Number(datos.otid),
            empleado_id:      Number(datos.empleado_id),
            rol:              datos.rol,
            horas_trabajadas: Number(datos.horas_trabajadas) || 0,
        };
        this.mecanicos.push(asignacion);
        return asignacion;
    },

    eliminarMecanico(id) {
        this.mecanicos = this.mecanicos.filter(m => m.id !== id);
    },

    obtenerMecanicos() {
        return this.mecanicos;
    },

    // Busca el nombre de un empleado por su ID
    nombreEmpleado(empleado_id) {
        const e = this.empleados.find(e => e.id === empleado_id);
        return e ? `${e.nombre} ${e.apellido}` : 'N/A';
    },
};


// ══════════════════════════════════════════════════════════
//  AUTENTICACIÓN (pertenece al Model: son datos del sistema)
// ══════════════════════════════════════════════════════════
Model.usuarios = [
    { usuario: 'admin',      password: 'admin123', rol: 'admin',     nombre: 'Administrador' },
    { usuario: 'mecanico1',  password: 'mec123',   rol: 'mecanico',  nombre: 'Carlos Ruiz' },
    { usuario: 'mecanico2',  password: 'mec456',   rol: 'mecanico',  nombre: 'Luis Torres' },
    { usuario: 'recepcion1', password: 'rec123',   rol: 'recepcion', nombre: 'Ana García' },
];

// Busca un usuario por credenciales y devuelve el objeto o null
Model.autenticar = function(usuario, password) {
    return this.usuarios.find(u => u.usuario === usuario && u.password === password) || null;
};

// Guarda la sesión en localStorage o sessionStorage
Model.guardarSesion = function(usuarioObj, recordar) {
    const storage = recordar ? localStorage : sessionStorage;
    storage.setItem('reyenigma_session', JSON.stringify({
        usuario: usuarioObj.usuario,
        nombre:  usuarioObj.nombre,
        rol:     usuarioObj.rol,
    }));
};

// Obtiene la sesión activa (de cualquier storage)
Model.obtenerSesion = function() {
    const raw = localStorage.getItem('reyenigma_session')
             || sessionStorage.getItem('reyenigma_session');
    return raw ? JSON.parse(raw) : null;
};

// Elimina la sesión (cerrar sesión)
Model.cerrarSesion = function() {
    localStorage.removeItem('reyenigma_session');
    sessionStorage.removeItem('reyenigma_session');
};
