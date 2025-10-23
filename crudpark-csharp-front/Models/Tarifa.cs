namespace CrudPark.Web.Models;

public class Tarifa
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string? Descripcion { get; set; }
    public decimal ValorHora { get; set; }
    public decimal ValorFraccion { get; set; }
    public int MinutosFraccion { get; set; }
    public decimal? TopeDiario { get; set; }
    public int TiempoGraciaMinutos { get; set; }
    public bool Activa { get; set; }
    public DateTime FechaCreacion { get; set; }
}

public class CrearTarifa
{
    public string Nombre { get; set; } = string.Empty;
    public string? Descripcion { get; set; }
    public decimal ValorHora { get; set; }
    public decimal ValorFraccion { get; set; }
    public int MinutosFraccion { get; set; } = 30;
    public decimal? TopeDiario { get; set; }
    public int TiempoGraciaMinutos { get; set; } = 30;
}

public class ActualizarTarifa
{
    public string? Nombre { get; set; }
    public string? Descripcion { get; set; }
    public decimal? ValorHora { get; set; }
    public decimal? ValorFraccion { get; set; }
    public int? MinutosFraccion { get; set; }
    public decimal? TopeDiario { get; set; }
    public int? TiempoGraciaMinutos { get; set; }
    public bool? Activa { get; set; }
}

