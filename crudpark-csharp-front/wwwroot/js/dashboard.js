// Funcionalidad específica para el Dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadDashboard();
});

function loadDashboard() {
    const dashboard = window.localStorageService.getDashboard();
    
    // Actualizar métricas principales
    document.querySelector('.card-text').textContent = dashboard.vehiculosEnParqueadero;
    document.querySelectorAll('.card-text')[1].textContent = `$${dashboard.ingresosDelDia.toLocaleString()}`;
    document.querySelectorAll('.card-text')[2].textContent = dashboard.mensualidadesActivas;
    document.querySelectorAll('.card-text')[3].textContent = dashboard.mensualidadesProximasAVencer;
    
    // Actualizar tabla de ingresos por tipo
    const ingresosTable = document.querySelector('table tbody');
    if (ingresosTable && dashboard.ingresosPorTipo.length > 0) {
        ingresosTable.innerHTML = dashboard.ingresosPorTipo.map(ingreso => `
            <tr>
                <td>${ingreso.tipo}</td>
                <td>${ingreso.cantidad}</td>
                <td>$${ingreso.montoTotal.toLocaleString()}</td>
            </tr>
        `).join('');
    }
    
    // Actualizar tabla de vehículos activos
    const vehiculosTable = document.querySelector('#vehiculosActivosTable tbody');
    if (vehiculosTable) {
        if (dashboard.vehiculosActivos.length === 0) {
            vehiculosTable.innerHTML = '<tr><td colspan="5" class="text-center">No hay vehículos en el parqueadero actualmente.</td></tr>';
        } else {
            vehiculosTable.innerHTML = dashboard.vehiculosActivos.map(vehiculo => {
                const fechaIngreso = new Date(vehiculo.fechaIngreso);
                return `
                    <tr>
                        <td>${vehiculo.ticketId}</td>
                        <td><strong>${vehiculo.placa}</strong></td>
                        <td>
                            <span class="badge bg-${vehiculo.tipo === 'Mensualidad' ? 'info' : 'secondary'}">
                                ${vehiculo.tipo}
                            </span>
                        </td>
                        <td>${fechaIngreso.toLocaleString()}</td>
                        <td>${vehiculo.tiempoEstadia}</td>
                    </tr>
                `;
            }).join('');
        }
    }
    
    // Crear gráfico de ingresos por tipo
    createIngresosChart(dashboard.ingresosPorTipo);
}

function createIngresosChart(ingresosPorTipo) {
    const ctx = document.getElementById('ingresosPorTipoChart');
    if (!ctx || !ingresosPorTipo || ingresosPorTipo.length === 0) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ingresosPorTipo.map(i => i.tipo),
            datasets: [{
                label: 'Cantidad',
                data: ingresosPorTipo.map(i => i.cantidad),
                backgroundColor: [
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(255, 206, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: 'Distribución de Ingresos por Tipo'
                }
            }
        }
    });
}
