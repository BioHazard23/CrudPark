// Servicio para manejar localStorage
class LocalStorageService {
    constructor() {
        this.initializeData();
    }

    // Inicializar datos por defecto si no existen
    initializeData() {
        if (!this.getData('operadores')) {
            this.setData('operadores', this.getDefaultOperadores());
        }
        if (!this.getData('tarifas')) {
            this.setData('tarifas', this.getDefaultTarifas());
        }
        if (!this.getData('mensualidades')) {
            this.setData('mensualidades', this.getDefaultMensualidades());
        }
        if (!this.getData('vehiculosActivos')) {
            this.setData('vehiculosActivos', this.getDefaultVehiculosActivos());
        }
        if (!this.getData('ingresosPorTipo')) {
            this.setData('ingresosPorTipo', this.getDefaultIngresosPorTipo());
        }
        if (!this.getData('ingresosPorDia')) {
            this.setData('ingresosPorDia', this.getDefaultIngresosPorDia());
        }
        if (!this.getData('ingresosPorMetodo')) {
            this.setData('ingresosPorMetodo', this.getDefaultIngresosPorMetodo());
        }
    }

    // Métodos genéricos para localStorage
    getData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    setData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    // Operadores
    getOperadores() {
        return this.getData('operadores') || [];
    }

    createOperador(operador) {
        const operadores = this.getOperadores();
        const nuevoOperador = {
            ...operador,
            id: this.getNextId(operadores),
            activo: true,
            fechaCreacion: new Date().toISOString()
        };
        operadores.push(nuevoOperador);
        this.setData('operadores', operadores);
        return nuevoOperador;
    }

    updateOperador(id, operador) {
        const operadores = this.getOperadores();
        const index = operadores.findIndex(o => o.id === id);
        if (index !== -1) {
            operadores[index] = { ...operadores[index], ...operador };
            this.setData('operadores', operadores);
            return true;
        }
        return false;
    }

    deleteOperador(id) {
        const operadores = this.getOperadores();
        const index = operadores.findIndex(o => o.id === id);
        if (index !== -1) {
            operadores[index].activo = false;
            this.setData('operadores', operadores);
            return true;
        }
        return false;
    }

    reactivarOperador(id) {
        const operadores = this.getOperadores();
        const index = operadores.findIndex(o => o.id == id); // Usar == en lugar de === para comparación flexible
        if (index !== -1) {
            operadores[index].activo = true;
            this.setData('operadores', operadores);
            return true;
        }
        return false;
    }

    // Tarifas
    getTarifas() {
        return this.getData('tarifas') || [];
    }

    createTarifa(tarifa) {
        const tarifas = this.getTarifas();
        const nuevaTarifa = {
            ...tarifa,
            id: this.getNextId(tarifas),
            activa: true,
            fechaCreacion: new Date().toISOString()
        };
        tarifas.push(nuevaTarifa);
        this.setData('tarifas', tarifas);
        return nuevaTarifa;
    }

    updateTarifa(id, tarifa) {
        const tarifas = this.getTarifas();
        const index = tarifas.findIndex(t => t.id === id);
        if (index !== -1) {
            tarifas[index] = { ...tarifas[index], ...tarifa };
            this.setData('tarifas', tarifas);
            return true;
        }
        return false;
    }

    deleteTarifa(id) {
        const tarifas = this.getTarifas();
        const index = tarifas.findIndex(t => t.id === id);
        if (index !== -1) {
            tarifas[index].activa = false;
            this.setData('tarifas', tarifas);
            return true;
        }
        return false;
    }

    reactivarTarifa(id) {
        const tarifas = this.getTarifas();
        const index = tarifas.findIndex(t => t.id == id); // Usar == en lugar de === para comparación flexible
        if (index !== -1) {
            tarifas[index].activa = true;
            this.setData('tarifas', tarifas);
            return true;
        }
        return false;
    }

    // Mensualidades
    getMensualidades() {
        return this.getData('mensualidades') || [];
    }

    createMensualidad(mensualidad) {
        const mensualidades = this.getMensualidades();
        const hoy = new Date();
        const fechaInicio = new Date(mensualidad.fechaInicio);
        const fechaFin = new Date(mensualidad.fechaFin);
        
        const nuevaMensualidad = {
            ...mensualidad,
            id: this.getNextId(mensualidades),
            activo: true,
            fechaCreacion: hoy.toISOString(),
            estaVigente: hoy >= fechaInicio && hoy <= fechaFin,
            proximaAVencer: new Date(hoy.getTime() + 3 * 24 * 60 * 60 * 1000) >= fechaFin && hoy <= fechaFin
        };
        mensualidades.push(nuevaMensualidad);
        this.setData('mensualidades', mensualidades);
        return nuevaMensualidad;
    }

    updateMensualidad(id, mensualidad) {
        const mensualidades = this.getMensualidades();
        const index = mensualidades.findIndex(m => m.id === id);
        if (index !== -1) {
            mensualidades[index] = { ...mensualidades[index], ...mensualidad };
            // Recalcular estado
            const hoy = new Date();
            const fechaInicio = new Date(mensualidades[index].fechaInicio);
            const fechaFin = new Date(mensualidades[index].fechaFin);
            mensualidades[index].estaVigente = hoy >= fechaInicio && hoy <= fechaFin;
            mensualidades[index].proximaAVencer = new Date(hoy.getTime() + 3 * 24 * 60 * 60 * 1000) >= fechaFin && hoy <= fechaFin;
            this.setData('mensualidades', mensualidades);
            return true;
        }
        return false;
    }

    deleteMensualidad(id) {
        const mensualidades = this.getMensualidades();
        const index = mensualidades.findIndex(m => m.id === id);
        if (index !== -1) {
            mensualidades[index].activo = false;
            this.setData('mensualidades', mensualidades);
            return true;
        }
        return false;
    }

    reactivarMensualidad(id) {
        const mensualidades = this.getMensualidades();
        const index = mensualidades.findIndex(m => m.id == id); // Usar == en lugar de === para comparación flexible
        if (index !== -1) {
            mensualidades[index].activo = true;
            // Recalcular estado de vigencia
            const hoy = new Date();
            const fechaInicio = new Date(mensualidades[index].fechaInicio);
            const fechaFin = new Date(mensualidades[index].fechaFin);
            mensualidades[index].estaVigente = hoy >= fechaInicio && hoy <= fechaFin;
            mensualidades[index].proximaAVencer = new Date(hoy.getTime() + 3 * 24 * 60 * 60 * 1000) >= fechaFin && hoy <= fechaFin;
            this.setData('mensualidades', mensualidades);
            return true;
        }
        return false;
    }

    // Dashboard
    getDashboard() {
        const vehiculosActivos = this.getData('vehiculosActivos') || [];
        const ingresosPorTipo = this.getData('ingresosPorTipo') || [];
        const mensualidades = this.getMensualidades();
        
        return {
            vehiculosEnParqueadero: vehiculosActivos.length,
            ingresosDelDia: ingresosPorTipo.reduce((sum, i) => sum + i.montoTotal, 0),
            ticketsDelDia: ingresosPorTipo.reduce((sum, i) => sum + i.cantidad, 0),
            mensualidadesActivas: mensualidades.filter(m => m.estaVigente).length,
            mensualidadesProximasAVencer: mensualidades.filter(m => m.proximaAVencer).length,
            mensualidadesVencidas: mensualidades.filter(m => !m.estaVigente && !m.proximaAVencer).length,
            ingresosPorTipo: ingresosPorTipo,
            vehiculosActivos: vehiculosActivos
        };
    }

    // Reportes
    getReporteIngresos(fechaInicio, fechaFin) {
        const ingresosPorDia = this.getData('ingresosPorDia') || [];
        const ingresosPorMetodo = this.getData('ingresosPorMetodo') || [];
        
        const fechaInicioObj = new Date(fechaInicio);
        const fechaFinObj = new Date(fechaFin);
        
        const ingresosFiltrados = ingresosPorDia.filter(i => {
            const fecha = new Date(i.fecha);
            return fecha >= fechaInicioObj && fecha <= fechaFinObj;
        });
        
        return {
            fechaInicio: fechaInicio,
            fechaFin: fechaFin,
            totalIngresos: ingresosFiltrados.reduce((sum, i) => sum + i.monto, 0),
            totalTickets: ingresosFiltrados.reduce((sum, i) => sum + i.cantidad, 0),
            ingresosPorDia: ingresosFiltrados,
            ingresosPorMetodo: ingresosPorMetodo
        };
    }

    // Utilidades
    getNextId(items) {
        return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
    }

    // Datos por defecto
    getDefaultOperadores() {
        const hoy = new Date();
        return [
            { id: 1, nombre: "Juan Pérez", usuario: "jperez", email: "juan.perez@crudpark.com", activo: true, fechaCreacion: new Date(hoy.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 2, nombre: "María García", usuario: "mgarcia", email: "maria.garcia@crudpark.com", activo: true, fechaCreacion: new Date(hoy.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 3, nombre: "Carlos López", usuario: "clopez", email: "carlos.lopez@crudpark.com", activo: false, fechaCreacion: new Date(hoy.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 4, nombre: "Ana Martínez", usuario: "amartinez", email: "ana.martinez@crudpark.com", activo: true, fechaCreacion: new Date(hoy.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 5, nombre: "Luis Rodríguez", usuario: "lrodriguez", email: "luis.rodriguez@crudpark.com", activo: true, fechaCreacion: new Date(hoy.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString() }
        ];
    }

    getDefaultTarifas() {
        const hoy = new Date();
        return [
            { id: 1, nombre: "Tarifa Estándar", descripcion: "Tarifa general para vehículos particulares", valorHora: 2000, valorFraccion: 1000, minutosFraccion: 30, topeDiario: 15000, tiempoGraciaMinutos: 30, activa: true, fechaCreacion: new Date(hoy.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 2, nombre: "Tarifa Premium", descripcion: "Tarifa para vehículos de lujo", valorHora: 3000, valorFraccion: 1500, minutosFraccion: 30, topeDiario: 25000, tiempoGraciaMinutos: 30, activa: true, fechaCreacion: new Date(hoy.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 3, nombre: "Tarifa Nocturna", descripcion: "Tarifa especial para horario nocturno", valorHora: 1500, valorFraccion: 750, minutosFraccion: 30, topeDiario: 10000, tiempoGraciaMinutos: 30, activa: false, fechaCreacion: new Date(hoy.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString() },
            { id: 4, nombre: "Tarifa Fin de Semana", descripcion: "Tarifa especial para fines de semana", valorHora: 2500, valorFraccion: 1250, minutosFraccion: 30, topeDiario: 20000, tiempoGraciaMinutos: 30, activa: true, fechaCreacion: new Date(hoy.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString() }
        ];
    }

    getDefaultMensualidades() {
        const hoy = new Date();
        return [
            { id: 1, nombreCliente: "Roberto Silva", email: "roberto.silva@email.com", placa: "ABC123", fechaInicio: new Date(hoy.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(), fechaFin: new Date(hoy.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(), valor: 150000, activo: true, fechaCreacion: new Date(hoy.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(), estaVigente: true, proximaAVencer: false },
            { id: 2, nombreCliente: "Patricia Vega", email: "patricia.vega@email.com", placa: "DEF456", fechaInicio: new Date(hoy.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(), fechaFin: new Date(hoy.getTime() + 15 * 24 * 60 * 60 * 1000).toISOString(), valor: 150000, activo: true, fechaCreacion: new Date(hoy.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(), estaVigente: true, proximaAVencer: false },
            { id: 3, nombreCliente: "Miguel Torres", email: "miguel.torres@email.com", placa: "GHI789", fechaInicio: new Date(hoy.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(), fechaFin: new Date(hoy.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(), valor: 150000, activo: true, fechaCreacion: new Date(hoy.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(), estaVigente: true, proximaAVencer: true },
            { id: 4, nombreCliente: "Sandra Morales", email: "sandra.morales@email.com", placa: "JKL012", fechaInicio: new Date(hoy.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), fechaFin: new Date(hoy.getTime() + 25 * 24 * 60 * 60 * 1000).toISOString(), valor: 150000, activo: true, fechaCreacion: new Date(hoy.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), estaVigente: true, proximaAVencer: false },
            { id: 5, nombreCliente: "Fernando Ruiz", email: "fernando.ruiz@email.com", placa: "MNO345", fechaInicio: new Date(hoy.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString(), fechaFin: new Date(hoy.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), valor: 150000, activo: true, fechaCreacion: new Date(hoy.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString(), estaVigente: false, proximaAVencer: false },
            { id: 6, nombreCliente: "Carmen Díaz", email: "carmen.diaz@email.com", placa: "PQR678", fechaInicio: new Date(hoy.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString(), fechaFin: new Date(hoy.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(), valor: 150000, activo: true, fechaCreacion: new Date(hoy.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString(), estaVigente: true, proximaAVencer: true }
        ];
    }

    getDefaultVehiculosActivos() {
        const ahora = new Date();
        return [
            { ticketId: 1001, placa: "ABC123", tipo: "Mensualidad", fechaIngreso: new Date(ahora.getTime() - 2 * 60 * 60 * 1000).toISOString(), tiempoEstadia: "02:00:00" },
            { ticketId: 1002, placa: "XYZ789", tipo: "Invitado", fechaIngreso: new Date(ahora.getTime() - 45 * 60 * 1000).toISOString(), tiempoEstadia: "00:45:00" },
            { ticketId: 1003, placa: "DEF456", tipo: "Mensualidad", fechaIngreso: new Date(ahora.getTime() - 90 * 60 * 1000).toISOString(), tiempoEstadia: "01:30:00" },
            { ticketId: 1004, placa: "GHI012", tipo: "Invitado", fechaIngreso: new Date(ahora.getTime() - 20 * 60 * 1000).toISOString(), tiempoEstadia: "00:20:00" },
            { ticketId: 1005, placa: "JKL345", tipo: "Invitado", fechaIngreso: new Date(ahora.getTime() - 195 * 60 * 1000).toISOString(), tiempoEstadia: "03:15:00" }
        ];
    }

    getDefaultIngresosPorTipo() {
        return [
            { tipo: "Invitado", cantidad: 25, montoTotal: 125000 },
            { tipo: "Mensualidad", cantidad: 8, montoTotal: 0 },
            { tipo: "Penalización", cantidad: 3, montoTotal: 15000 }
        ];
    }

    getDefaultIngresosPorDia() {
        const hoy = new Date();
        return [
            { fecha: new Date(hoy.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString(), monto: 85000, cantidad: 18 },
            { fecha: new Date(hoy.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), monto: 92000, cantidad: 22 },
            { fecha: new Date(hoy.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(), monto: 78000, cantidad: 16 },
            { fecha: new Date(hoy.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(), monto: 105000, cantidad: 25 },
            { fecha: new Date(hoy.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), monto: 88000, cantidad: 20 },
            { fecha: new Date(hoy.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(), monto: 95000, cantidad: 23 },
            { fecha: hoy.toISOString(), monto: 140000, cantidad: 33 }
        ];
    }

    getDefaultIngresosPorMetodo() {
        return [
            { metodoPago: "Efectivo", monto: 75000, cantidad: 15 },
            { metodoPago: "Tarjeta", monto: 45000, cantidad: 12 },
            { metodoPago: "Transferencia", monto: 20000, cantidad: 6 }
        ];
    }
}

// Crear instancia global
window.localStorageService = new LocalStorageService();
