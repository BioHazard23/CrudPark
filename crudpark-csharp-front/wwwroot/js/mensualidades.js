// Funcionalidad específica para la página de Mensualidades
document.addEventListener('DOMContentLoaded', function() {
    loadMensualidades();
    // Configurar fecha mínima como hoy
    const hoy = new Date().toISOString().split('T')[0];
    document.getElementById('fechaInicio').value = hoy;
    document.getElementById('fechaInicio').min = hoy;
    document.getElementById('fechaFin').min = hoy;
});

function loadMensualidades() {
    const mensualidades = window.localStorageService.getMensualidades();
    const tbody = document.querySelector('#mensualidadesTable tbody');
    
    if (mensualidades.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center">No hay mensualidades registradas.</td></tr>';
        return;
    }

    tbody.innerHTML = mensualidades.map(mensualidad => {
        const fechaInicio = new Date(mensualidad.fechaInicio).toLocaleDateString();
        const fechaFin = new Date(mensualidad.fechaFin).toLocaleDateString();
        
        let estadoBadge = '';
        if (mensualidad.estaVigente) {
            estadoBadge = '<span class="badge bg-success">Vigente</span>';
        } else if (mensualidad.proximaAVencer) {
            estadoBadge = '<span class="badge bg-warning">Próxima a Vencer</span>';
        } else {
            estadoBadge = '<span class="badge bg-danger">Vencida</span>';
        }

        return `
            <tr class="${mensualidad.proximaAVencer ? 'table-warning' : ''}">
                <td>${mensualidad.id}</td>
                <td>${mensualidad.nombreCliente}</td>
                <td><strong>${mensualidad.placa}</strong></td>
                <td>${mensualidad.email || ''}</td>
                <td>${fechaInicio}</td>
                <td>${fechaFin}</td>
                <td>$${mensualidad.valor.toLocaleString()}</td>
                <td>${estadoBadge}</td>
                <td>
                    ${mensualidad.activo ? `
                        <button class="btn btn-sm btn-danger" onclick="inactivarMensualidad(${mensualidad.id})" title="Inactivar">
                            <i class="bi bi-x-circle"></i>
                        </button>
                    ` : `
                        <button class="btn btn-sm btn-success" onclick="reactivarMensualidad(${mensualidad.id})" title="Reactivar">
                            <i class="bi bi-check-circle"></i>
                        </button>
                    `}
                </td>
            </tr>
        `;
    }).join('');
}

function inactivarMensualidad(id) {
    if (confirm('¿Está seguro de inactivar esta mensualidad?')) {
        const success = window.localStorageService.deleteMensualidad(id);
        if (success) {
            showMessage('Mensualidad inactivada exitosamente', 'success');
            loadMensualidades();
        } else {
            showMessage('Error al inactivar mensualidad', 'error');
        }
    }
}

function reactivarMensualidad(id) {
    if (confirm('¿Está seguro de que desea reactivar esta mensualidad?')) {
        const success = window.localStorageService.reactivarMensualidad(id);
        if (success) {
            showMessage('Mensualidad reactivada correctamente', 'success');
            loadMensualidades();
        } else {
            showMessage('Error al reactivar mensualidad', 'error');
        }
    }
}

function crearMensualidad() {
    const nombreCliente = document.getElementById('nombreCliente').value;
    const placa = document.getElementById('placa').value;
    const email = document.getElementById('email').value;
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;
    const valor = parseFloat(document.getElementById('valor').value);

    if (!nombreCliente || !placa || !fechaInicio || !fechaFin || !valor) {
        showMessage('Por favor complete todos los campos requeridos', 'error');
        return;
    }

    if (new Date(fechaFin) <= new Date(fechaInicio)) {
        showMessage('La fecha de fin debe ser posterior a la fecha de inicio', 'error');
        return;
    }

    const nuevaMensualidad = {
        nombreCliente: nombreCliente,
        placa: placa,
        email: email,
        fechaInicio: fechaInicio,
        fechaFin: fechaFin,
        valor: valor
    };

    const mensualidad = window.localStorageService.createMensualidad(nuevaMensualidad);
    if (mensualidad) {
        showMessage('Mensualidad creada exitosamente', 'success');
        loadMensualidades();
        // Limpiar formulario y cerrar modal
        document.getElementById('nuevaMensualidadModal').querySelector('form').reset();
        bootstrap.Modal.getInstance(document.getElementById('nuevaMensualidadModal')).hide();
    } else {
        showMessage('Error al crear mensualidad', 'error');
    }
}

function notificarVencimientos() {
    const mensualidades = window.localStorageService.getMensualidades();
    const proximasAVencer = mensualidades.filter(m => m.proximaAVencer && m.activo);
    
    if (proximasAVencer.length === 0) {
        showMessage('No hay mensualidades próximas a vencer', 'info');
        return;
    }

    // Simular envío de notificaciones
    showMessage(`Se enviaron notificaciones a ${proximasAVencer.length} clientes con mensualidades próximas a vencer`, 'success');
}

function showMessage(message, type) {
    const alertClass = type === 'success' ? 'alert-success' : type === 'info' ? 'alert-info' : 'alert-danger';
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
