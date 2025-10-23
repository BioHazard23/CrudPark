namespace CrudPark.Web.Models;

public class Dashboard
{
    public int VehiculosEnParqueadero { get; set; }
    public decimal IngresosDelDia { get; set; }
    public int TicketsDelDia { get; set; }
    public int MensualidadesActivas { get; set; }
    public int MensualidadesProximasAVencer { get; set; }
    public int MensualidadesVencidas { get; set; }
    public List<IngresosPorTipo> IngresosPorTipo { get; set; } = new();
    public List<VehiculosActivos> VehiculosActivos { get; set; } = new();
}

public class IngresosPorTipo
{
    public string Tipo { get; set; } = string.Empty;
    public int Cantidad { get; set; }
    public decimal MontoTotal { get; set; }
}

public class VehiculosActivos
{
    public int TicketId { get; set; }
    public string Placa { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public DateTime FechaIngreso { get; set; }
    public TimeSpan TiempoEstadia { get; set; }
}

public class ReporteIngresos
{
    public DateTime FechaInicio { get; set; }
    public DateTime FechaFin { get; set; }
    public decimal TotalIngresos { get; set; }
    public int TotalTickets { get; set; }
    public List<IngresosPorDia> IngresosPorDia { get; set; } = new();
    public List<IngresosPorMetodo> IngresosPorMetodo { get; set; } = new();
}

public class IngresosPorDia
{
    public DateTime Fecha { get; set; }
    public decimal Monto { get; set; }
    public int Cantidad { get; set; }
}

public class IngresosPorMetodo
{
    public string MetodoPago { get; set; } = string.Empty;
    public decimal Monto { get; set; }
    public int Cantidad { get; set; }
}

