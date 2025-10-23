// Funcionalidad específica para la página de Tarifas
document.addEventListener('DOMContentLoaded', function() {
    loadTarifas();
});

function loadTarifas() {
    const tarifas = window.localStorageService.getTarifas();
    const tbody = document.querySelector('#tarifasTable tbody');
    
    if (tarifas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center">No hay tarifas registradas.</td></tr>';
        return;
    }

    tbody.innerHTML = tarifas.map(tarifa => `
        <tr class="${tarifa.activa ? 'table-success' : ''}">
            <td>${tarifa.id}</td>
            <td><strong>${tarifa.nombre}</strong></td>
            <td>${tarifa.descripcion || ''}</td>
            <td>$${tarifa.valorHora.toLocaleString()}</td>
            <td>$${tarifa.valorFraccion.toLocaleString()}</td>
            <td>${tarifa.topeDiario ? `$${tarifa.topeDiario.toLocaleString()}` : 'Sin tope'}</td>
            <td>${tarifa.tiempoGraciaMinutos} min</td>
            <td>
                <span class="badge bg-${tarifa.activa ? 'success' : 'secondary'}">
                    ${tarifa.activa ? 'Activa' : 'Inactiva'}
                </span>
            </td>
            <td>
                ${tarifa.activa ? `
                    <button class="btn btn-sm btn-danger" onclick="inactivarTarifa(${tarifa.id})" title="Inactivar">
                        <i class="bi bi-x-circle"></i>
                    </button>
                ` : `
                    <button class="btn btn-sm btn-success" onclick="reactivarTarifa(${tarifa.id})" title="Reactivar">
                        <i class="bi bi-check-circle"></i>
                    </button>
                `}
            </td>
        </tr>
    `).join('');
}

function inactivarTarifa(id) {
    if (confirm('¿Está seguro de inactivar esta tarifa?')) {
        const success = window.localStorageService.deleteTarifa(id);
        if (success) {
            showMessage('Tarifa inactivada exitosamente', 'success');
            loadTarifas();
        } else {
            showMessage('Error al inactivar tarifa', 'error');
        }
    }
}

function reactivarTarifa(id) {
    if (confirm('¿Está seguro de que desea reactivar esta tarifa?')) {
        const success = window.localStorageService.reactivarTarifa(id);
        if (success) {
            showMessage('Tarifa reactivada correctamente', 'success');
            loadTarifas();
        } else {
            showMessage('Error al reactivar tarifa', 'error');
        }
    }
}

function crearTarifa() {
    const nombre = document.getElementById('nombre').value;
    const descripcion = document.getElementById('descripcion').value;
    const valorHora = parseFloat(document.getElementById('valorHora').value);
    const valorFraccion = parseFloat(document.getElementById('valorFraccion').value);
    const minutosFraccion = parseInt(document.getElementById('minutosFraccion').value);
    const tiempoGraciaMinutos = parseInt(document.getElementById('tiempoGraciaMinutos').value);
    const topeDiario = document.getElementById('topeDiario').value ? parseFloat(document.getElementById('topeDiario').value) : null;

    if (!nombre || !valorHora || !valorFraccion || !minutosFraccion || !tiempoGraciaMinutos) {
        showMessage('Por favor complete todos los campos requeridos', 'error');
        return;
    }

    const nuevaTarifa = {
        nombre: nombre,
        descripcion: descripcion,
        valorHora: valorHora,
        valorFraccion: valorFraccion,
        minutosFraccion: minutosFraccion,
        tiempoGraciaMinutos: tiempoGraciaMinutos,
        topeDiario: topeDiario
    };

    const tarifa = window.localStorageService.createTarifa(nuevaTarifa);
    if (tarifa) {
        showMessage('Tarifa creada exitosamente', 'success');
        loadTarifas();
        // Limpiar formulario y cerrar modal
        document.getElementById('nuevaTarifaModal').querySelector('form').reset();
        bootstrap.Modal.getInstance(document.getElementById('nuevaTarifaModal')).hide();
    } else {
        showMessage('Error al crear tarifa', 'error');
    }
}

function showMessage(message, type) {
    const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
    const alertHtml = `
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    // Insertar mensaje al inicio del contenido principal
    const mainContent = document.querySelector('.main-content');
    const existingAlert = mainContent.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    mainContent.insertAdjacentHTML('afterbegin', alertHtml);
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        const alert = mainContent.querySelector('.alert');
        if (alert) {
            alert.remove();
        }
    }, 5000);
}
