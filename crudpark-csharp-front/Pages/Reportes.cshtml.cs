using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using CrudPark.Web.Services;
using CrudPark.Web.Models;

namespace CrudPark.Web.Pages;

public class ReportesModel : PageModel
{
    private readonly MockDataService _mockDataService;
    private readonly ILogger<ReportesModel> _logger;

    public ReporteIngresos? Reporte { get; set; }

    [BindProperty(SupportsGet = true)]
    public DateTime FechaInicio { get; set; } = DateTime.Now.AddDays(-7);

    [BindProperty(SupportsGet = true)]
    public DateTime FechaFin { get; set; } = DateTime.Now;

    public ReportesModel(MockDataService mockDataService, ILogger<ReportesModel> logger)
    {
        _mockDataService = mockDataService;
        _logger = logger;
    }

    public void OnGet()
    {
        try
        {
            Reporte = _mockDataService.GetReporteIngresos(FechaInicio, FechaFin);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al obtener el reporte");
        }
    }
}

