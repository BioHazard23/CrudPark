namespace CrudPark.Web.Models;

public class Mensualidad
{
    public int Id { get; set; }
    public string NombreCliente { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Placa { get; set; } = string.Empty;
    public DateTime FechaInicio { get; set; }
    public DateTime FechaFin { get; set; }
    public decimal Valor { get; set; }
    public bool Activo { get; set; }
    public DateTime FechaCreacion { get; set; }
    public bool EstaVigente { get; set; }
    public bool ProximaAVencer { get; set; }
}

public class CrearMensualidad
{
    public string NombreCliente { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string Placa { get; set; } = string.Empty;
    public DateTime FechaInicio { get; set; }
    public DateTime FechaFin { get; set; }
    public decimal Valor { get; set; }
}

public class ActualizarMensualidad
{
    public string? NombreCliente { get; set; }
    public string? Email { get; set; }
    public DateTime? FechaFin { get; set; }
    public decimal? Valor { get; set; }
    public bool? Activo { get; set; }
}

