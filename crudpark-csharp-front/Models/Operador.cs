namespace CrudPark.Web.Models;

public class Operador
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Usuario { get; set; } = string.Empty;
    public string? Email { get; set; }
    public bool Activo { get; set; }
    public DateTime FechaCreacion { get; set; }
}

public class CrearOperador
{
    public string Nombre { get; set; } = string.Empty;
    public string Usuario { get; set; } = string.Empty;
    public string Contrasena { get; set; } = string.Empty;
    public string? Email { get; set; }
}

public class ActualizarOperador
{
    public string? Nombre { get; set; }
    public string? Email { get; set; }
    public bool? Activo { get; set; }
    public string? Contrasena { get; set; }
}

