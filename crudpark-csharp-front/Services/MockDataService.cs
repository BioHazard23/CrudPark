using CrudPark.Web.Models;

namespace CrudPark.Web.Services;

public class MockDataService
{
    private readonly List<Operador> _operadores;
    private readonly List<Mensualidad> _mensualidades;
    private readonly List<Tarifa> _tarifas;
    private readonly List<VehiculosActivos> _vehiculosActivos;
    private readonly List<IngresosPorTipo> _ingresosPorTipo;
    private readonly List<IngresosPorDia> _ingresosPorDia;
    private readonly List<IngresosPorMetodo> _ingresosPorMetodo;

    public MockDataService()
    {
        _operadores = GenerarOperadores();
        _mensualidades = GenerarMensualidades();
        _tarifas = GenerarTarifas();
        _vehiculosActivos = GenerarVehiculosActivos();
        _ingresosPorTipo = GenerarIngresosPorTipo();
        _ingresosPorDia = GenerarIngresosPorDia();
        _ingresosPorMetodo = GenerarIngresosPorMetodo();
    }

    public Dashboard GetDashboard()
    {
        return new Dashboard
        {
            VehiculosEnParqueadero = _vehiculosActivos.Count,
            IngresosDelDia = _ingresosPorTipo.Sum(i => i.MontoTotal),
            TicketsDelDia = _ingresosPorTipo.Sum(i => i.Cantidad),
            MensualidadesActivas = _mensualidades.Count(m => m.EstaVigente),
            MensualidadesProximasAVencer = _mensualidades.Count(m => m.ProximaAVencer),
            MensualidadesVencidas = _mensualidades.Count(m => !m.EstaVigente && !m.ProximaAVencer),
            IngresosPorTipo = _ingresosPorTipo,
            VehiculosActivos = _vehiculosActivos
        };
    }

    public List<Operador> GetOperadores()
    {
        return _operadores;
    }

    public Operador? GetOperador(int id)
    {
        return _operadores.FirstOrDefault(o => o.Id == id);
    }

    public Operador CrearOperador(CrearOperador operador)
    {
        var nuevoOperador = new Operador
        {
            Id = _operadores.Max(o => o.Id) + 1,
            Nombre = operador.Nombre,
            Usuario = operador.Usuario,
            Email = operador.Email,
            Activo = true,
            FechaCreacion = DateTime.Now
        };
        _operadores.Add(nuevoOperador);
        return nuevoOperador;
    }

    public bool ActualizarOperador(int id, ActualizarOperador operador)
    {
        var operadorExistente = _operadores.FirstOrDefault(o => o.Id == id);
        if (operadorExistente == null) return false;

        if (!string.IsNullOrEmpty(operador.Nombre))
            operadorExistente.Nombre = operador.Nombre;
        if (!string.IsNullOrEmpty(operador.Email))
            operadorExistente.Email = operador.Email;
        if (operador.Activo.HasValue)
            operadorExistente.Activo = operador.Activo.Value;

        return true;
    }

    public bool EliminarOperador(int id)
    {
        var operador = _operadores.FirstOrDefault(o => o.Id == id);
        if (operador == null) return false;
        
        operador.Activo = false;
        return true;
    }

    public List<Mensualidad> GetMensualidades()
    {
        return _mensualidades;
    }

    public Mensualidad? GetMensualidad(int id)
    {
        return _mensualidades.FirstOrDefault(m => m.Id == id);
    }

    public Mensualidad CrearMensualidad(CrearMensualidad mensualidad)
    {
        var nuevaMensualidad = new Mensualidad
        {
            Id = _mensualidades.Max(m => m.Id) + 1,
            NombreCliente = mensualidad.NombreCliente,
            Email = mensualidad.Email,
            Placa = mensualidad.Placa,
            FechaInicio = mensualidad.FechaInicio,
            FechaFin = mensualidad.FechaFin,
            Valor = mensualidad.Valor,
            Activo = true,
            FechaCreacion = DateTime.Now,
            EstaVigente = DateTime.Now >= mensualidad.FechaInicio && DateTime.Now <= mensualidad.FechaFin,
            ProximaAVencer = DateTime.Now.AddDays(3) >= mensualidad.FechaFin && DateTime.Now <= mensualidad.FechaFin
        };
        _mensualidades.Add(nuevaMensualidad);
        return nuevaMensualidad;
    }

    public bool ActualizarMensualidad(int id, ActualizarMensualidad mensualidad)
    {
        var mensualidadExistente = _mensualidades.FirstOrDefault(m => m.Id == id);
        if (mensualidadExistente == null) return false;

        if (!string.IsNullOrEmpty(mensualidad.NombreCliente))
            mensualidadExistente.NombreCliente = mensualidad.NombreCliente;
        if (!string.IsNullOrEmpty(mensualidad.Email))
            mensualidadExistente.Email = mensualidad.Email;
        if (mensualidad.FechaFin.HasValue)
            mensualidadExistente.FechaFin = mensualidad.FechaFin.Value;
        if (mensualidad.Valor.HasValue)
            mensualidadExistente.Valor = mensualidad.Valor.Value;
        if (mensualidad.Activo.HasValue)
            mensualidadExistente.Activo = mensualidad.Activo.Value;

        // Recalcular estado
        mensualidadExistente.EstaVigente = DateTime.Now >= mensualidadExistente.FechaInicio && DateTime.Now <= mensualidadExistente.FechaFin;
        mensualidadExistente.ProximaAVencer = DateTime.Now.AddDays(3) >= mensualidadExistente.FechaFin && DateTime.Now <= mensualidadExistente.FechaFin;

        return true;
    }

    public bool EliminarMensualidad(int id)
    {
        var mensualidad = _mensualidades.FirstOrDefault(m => m.Id == id);
        if (mensualidad == null) return false;
        
        mensualidad.Activo = false;
        return true;
    }

    public List<Tarifa> GetTarifas()
    {
        return _tarifas;
    }

    public Tarifa? GetTarifa(int id)
    {
        return _tarifas.FirstOrDefault(t => t.Id == id);
    }

    public Tarifa CrearTarifa(CrearTarifa tarifa)
    {
        var nuevaTarifa = new Tarifa
        {
            Id = _tarifas.Max(t => t.Id) + 1,
            Nombre = tarifa.Nombre,
            Descripcion = tarifa.Descripcion,
            ValorHora = tarifa.ValorHora,
            ValorFraccion = tarifa.ValorFraccion,
            MinutosFraccion = tarifa.MinutosFraccion,
            TopeDiario = tarifa.TopeDiario,
            TiempoGraciaMinutos = tarifa.TiempoGraciaMinutos,
            Activa = true,
            FechaCreacion = DateTime.Now
        };
        _tarifas.Add(nuevaTarifa);
        return nuevaTarifa;
    }

    public bool ActualizarTarifa(int id, ActualizarTarifa tarifa)
    {
        var tarifaExistente = _tarifas.FirstOrDefault(t => t.Id == id);
        if (tarifaExistente == null) return false;

        if (!string.IsNullOrEmpty(tarifa.Nombre))
            tarifaExistente.Nombre = tarifa.Nombre;
        if (!string.IsNullOrEmpty(tarifa.Descripcion))
            tarifaExistente.Descripcion = tarifa.Descripcion;
        if (tarifa.ValorHora.HasValue)
            tarifaExistente.ValorHora = tarifa.ValorHora.Value;
        if (tarifa.ValorFraccion.HasValue)
            tarifaExistente.ValorFraccion = tarifa.ValorFraccion.Value;
        if (tarifa.MinutosFraccion.HasValue)
            tarifaExistente.MinutosFraccion = tarifa.MinutosFraccion.Value;
        if (tarifa.TopeDiario.HasValue)
            tarifaExistente.TopeDiario = tarifa.TopeDiario.Value;
        if (tarifa.TiempoGraciaMinutos.HasValue)
            tarifaExistente.TiempoGraciaMinutos = tarifa.TiempoGraciaMinutos.Value;
        if (tarifa.Activa.HasValue)
            tarifaExistente.Activa = tarifa.Activa.Value;

        return true;
    }

    public bool EliminarTarifa(int id)
    {
        var tarifa = _tarifas.FirstOrDefault(t => t.Id == id);
        if (tarifa == null) return false;
        
        tarifa.Activa = false;
        return true;
    }

    public ReporteIngresos GetReporteIngresos(DateTime fechaInicio, DateTime fechaFin)
    {
        return new ReporteIngresos
        {
            FechaInicio = fechaInicio,
            FechaFin = fechaFin,
            TotalIngresos = _ingresosPorDia.Where(i => i.Fecha >= fechaInicio && i.Fecha <= fechaFin).Sum(i => i.Monto),
            TotalTickets = _ingresosPorDia.Where(i => i.Fecha >= fechaInicio && i.Fecha <= fechaFin).Sum(i => i.Cantidad),
            IngresosPorDia = _ingresosPorDia.Where(i => i.Fecha >= fechaInicio && i.Fecha <= fechaFin).ToList(),
            IngresosPorMetodo = _ingresosPorMetodo
        };
    }

    public bool NotificarVencimientos()
    {
        // Simular notificación de vencimientos
        return true;
    }

    private List<Operador> GenerarOperadores()
    {
        return new List<Operador>
        {
            new Operador { Id = 1, Nombre = "Juan Pérez", Usuario = "jperez", Email = "juan.perez@crudpark.com", Activo = true, FechaCreacion = DateTime.Now.AddDays(-30) },
            new Operador { Id = 2, Nombre = "María García", Usuario = "mgarcia", Email = "maria.garcia@crudpark.com", Activo = true, FechaCreacion = DateTime.Now.AddDays(-25) },
            new Operador { Id = 3, Nombre = "Carlos López", Usuario = "clopez", Email = "carlos.lopez@crudpark.com", Activo = false, FechaCreacion = DateTime.Now.AddDays(-20) },
            new Operador { Id = 4, Nombre = "Ana Martínez", Usuario = "amartinez", Email = "ana.martinez@crudpark.com", Activo = true, FechaCreacion = DateTime.Now.AddDays(-15) },
            new Operador { Id = 5, Nombre = "Luis Rodríguez", Usuario = "lrodriguez", Email = "luis.rodriguez@crudpark.com", Activo = true, FechaCreacion = DateTime.Now.AddDays(-10) }
        };
    }

    private List<Mensualidad> GenerarMensualidades()
    {
        var hoy = DateTime.Now;
        return new List<Mensualidad>
        {
            new Mensualidad { Id = 1, NombreCliente = "Roberto Silva", Email = "roberto.silva@email.com", Placa = "ABC123", FechaInicio = hoy.AddDays(-20), FechaFin = hoy.AddDays(10), Valor = 150000, Activo = true, FechaCreacion = hoy.AddDays(-20), EstaVigente = true, ProximaAVencer = false },
            new Mensualidad { Id = 2, NombreCliente = "Patricia Vega", Email = "patricia.vega@email.com", Placa = "DEF456", FechaInicio = hoy.AddDays(-15), FechaFin = hoy.AddDays(15), Valor = 150000, Activo = true, FechaCreacion = hoy.AddDays(-15), EstaVigente = true, ProximaAVencer = false },
            new Mensualidad { Id = 3, NombreCliente = "Miguel Torres", Email = "miguel.torres@email.com", Placa = "GHI789", FechaInicio = hoy.AddDays(-10), FechaFin = hoy.AddDays(2), Valor = 150000, Activo = true, FechaCreacion = hoy.AddDays(-10), EstaVigente = true, ProximaAVencer = true },
            new Mensualidad { Id = 4, NombreCliente = "Sandra Morales", Email = "sandra.morales@email.com", Placa = "JKL012", FechaInicio = hoy.AddDays(-5), FechaFin = hoy.AddDays(25), Valor = 150000, Activo = true, FechaCreacion = hoy.AddDays(-5), EstaVigente = true, ProximaAVencer = false },
            new Mensualidad { Id = 5, NombreCliente = "Fernando Ruiz", Email = "fernando.ruiz@email.com", Placa = "MNO345", FechaInicio = hoy.AddDays(-30), FechaFin = hoy.AddDays(-5), Valor = 150000, Activo = true, FechaCreacion = hoy.AddDays(-30), EstaVigente = false, ProximaAVencer = false },
            new Mensualidad { Id = 6, NombreCliente = "Carmen Díaz", Email = "carmen.diaz@email.com", Placa = "PQR678", FechaInicio = hoy.AddDays(-25), FechaFin = hoy.AddDays(1), Valor = 150000, Activo = true, FechaCreacion = hoy.AddDays(-25), EstaVigente = true, ProximaAVencer = true }
        };
    }

    private List<Tarifa> GenerarTarifas()
    {
        return new List<Tarifa>
        {
            new Tarifa { Id = 1, Nombre = "Tarifa Estándar", Descripcion = "Tarifa general para vehículos particulares", ValorHora = 2000, ValorFraccion = 1000, MinutosFraccion = 30, TopeDiario = 15000, TiempoGraciaMinutos = 30, Activa = true, FechaCreacion = DateTime.Now.AddDays(-30) },
            new Tarifa { Id = 2, Nombre = "Tarifa Premium", Descripcion = "Tarifa para vehículos de lujo", ValorHora = 3000, ValorFraccion = 1500, MinutosFraccion = 30, TopeDiario = 25000, TiempoGraciaMinutos = 30, Activa = true, FechaCreacion = DateTime.Now.AddDays(-25) },
            new Tarifa { Id = 3, Nombre = "Tarifa Nocturna", Descripcion = "Tarifa especial para horario nocturno", ValorHora = 1500, ValorFraccion = 750, MinutosFraccion = 30, TopeDiario = 10000, TiempoGraciaMinutos = 30, Activa = false, FechaCreacion = DateTime.Now.AddDays(-20) },
            new Tarifa { Id = 4, Nombre = "Tarifa Fin de Semana", Descripcion = "Tarifa especial para fines de semana", ValorHora = 2500, ValorFraccion = 1250, MinutosFraccion = 30, TopeDiario = 20000, TiempoGraciaMinutos = 30, Activa = true, FechaCreacion = DateTime.Now.AddDays(-15) }
        };
    }

    private List<VehiculosActivos> GenerarVehiculosActivos()
    {
        var ahora = DateTime.Now;
        return new List<VehiculosActivos>
        {
            new VehiculosActivos { TicketId = 1001, Placa = "ABC123", Tipo = "Mensualidad", FechaIngreso = ahora.AddHours(-2), TiempoEstadia = TimeSpan.FromHours(2) },
            new VehiculosActivos { TicketId = 1002, Placa = "XYZ789", Tipo = "Invitado", FechaIngreso = ahora.AddMinutes(-45), TiempoEstadia = TimeSpan.FromMinutes(45) },
            new VehiculosActivos { TicketId = 1003, Placa = "DEF456", Tipo = "Mensualidad", FechaIngreso = ahora.AddHours(-1).AddMinutes(-30), TiempoEstadia = TimeSpan.FromHours(1).Add(TimeSpan.FromMinutes(30)) },
            new VehiculosActivos { TicketId = 1004, Placa = "GHI012", Tipo = "Invitado", FechaIngreso = ahora.AddMinutes(-20), TiempoEstadia = TimeSpan.FromMinutes(20) },
            new VehiculosActivos { TicketId = 1005, Placa = "JKL345", Tipo = "Invitado", FechaIngreso = ahora.AddHours(-3).AddMinutes(-15), TiempoEstadia = TimeSpan.FromHours(3).Add(TimeSpan.FromMinutes(15)) }
        };
    }

    private List<IngresosPorTipo> GenerarIngresosPorTipo()
    {
        return new List<IngresosPorTipo>
        {
            new IngresosPorTipo { Tipo = "Invitado", Cantidad = 25, MontoTotal = 125000 },
            new IngresosPorTipo { Tipo = "Mensualidad", Cantidad = 8, MontoTotal = 0 },
            new IngresosPorTipo { Tipo = "Penalización", Cantidad = 3, MontoTotal = 15000 }
        };
    }

    private List<IngresosPorDia> GenerarIngresosPorDia()
    {
        var hoy = DateTime.Now.Date;
        return new List<IngresosPorDia>
        {
            new IngresosPorDia { Fecha = hoy.AddDays(-6), Monto = 85000, Cantidad = 18 },
            new IngresosPorDia { Fecha = hoy.AddDays(-5), Monto = 92000, Cantidad = 22 },
            new IngresosPorDia { Fecha = hoy.AddDays(-4), Monto = 78000, Cantidad = 16 },
            new IngresosPorDia { Fecha = hoy.AddDays(-3), Monto = 105000, Cantidad = 25 },
            new IngresosPorDia { Fecha = hoy.AddDays(-2), Monto = 88000, Cantidad = 20 },
            new IngresosPorDia { Fecha = hoy.AddDays(-1), Monto = 95000, Cantidad = 23 },
            new IngresosPorDia { Fecha = hoy, Monto = 140000, Cantidad = 33 }
        };
    }

    private List<IngresosPorMetodo> GenerarIngresosPorMetodo()
    {
        return new List<IngresosPorMetodo>
        {
            new IngresosPorMetodo { MetodoPago = "Efectivo", Monto = 75000, Cantidad = 15 },
            new IngresosPorMetodo { MetodoPago = "Tarjeta", Monto = 45000, Cantidad = 12 },
            new IngresosPorMetodo { MetodoPago = "Transferencia", Monto = 20000, Cantidad = 6 }
        };
    }
}
