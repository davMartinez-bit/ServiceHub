// Demanda Management Module
class DemandaManager {
    constructor(app) {
        this.app = app;
        this.setupDemandaModal();
        this.setupFilters();
        this.APPLY_KEY = 'servicehub-applications';
    }

    setupDemandaModal() {
        const modal = document.getElementById('demanda-modal');
        const form = document.getElementById('demanda-form');
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.createDemanda();
            });
        }
    }

    setupFilters() {
        const filterButtons = document.querySelectorAll('[onclick*="Filter"]');
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const action = button.getAttribute('onclick');
                if (action.includes('applyFilters')) {
                    this.applyFilters();
                } else if (action.includes('clearFilters')) {
                    this.clearFilters();
                }
            });
        });
    }

    // --- Postulaciones (aplicaciones) ---
    loadApplications() {
        try {
            const raw = localStorage.getItem(this.APPLY_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (_e) { return {}; }
    }
    saveApplications(apps) {
        localStorage.setItem(this.APPLY_KEY, JSON.stringify(apps));
    }
    addApplication(demandaId, application) {
        const apps = this.loadApplications();
        if (!apps[demandaId]) apps[demandaId] = [];
        apps[demandaId].unshift(application);
        this.saveApplications(apps);
    }
    getApplicationsByDemanda(demandaId) {
        const apps = this.loadApplications();
        return apps[demandaId] || [];
    }

    // Crear demanda
    createDemanda() {
        const formData = {
            titulo: document.getElementById('demanda-titulo').value,
            descripcion: document.getElementById('demanda-descripcion').value,
            cliente: document.getElementById('demanda-cliente').value,
            prioridad: document.getElementById('demanda-prioridad').value,
            fechaLimite: document.getElementById('demanda-fecha-limite').value
        };

        if (!this.validateDemandaForm(formData)) {
            return;
        }

        this.app.addDemanda(formData);
        closeDemandaModal();
        document.getElementById('demanda-form').reset();
    }

    validateDemandaForm(data) {
        const errors = [];
        if (!data.titulo.trim()) errors.push('El título es requerido');
        if (!data.descripcion.trim()) errors.push('La descripción es requerida');
        if (!data.cliente.trim()) errors.push('El cliente es requerido');
        if (!data.fechaLimite) {
            errors.push('La fecha límite es requerida');
        } else {
            const fechaLimite = new Date(data.fechaLimite);
            const hoy = new Date(); hoy.setHours(0,0,0,0);
            if (fechaLimite < hoy) errors.push('La fecha límite no puede ser anterior a hoy');
        }
        if (errors.length) { alert(errors.join('\n')); return false; }
        return true;
    }

    // Filtros existentes
    applyFilters() {
        const estado = document.getElementById('filter-estado').value;
        const prioridad = document.getElementById('filter-prioridad').value;
        const fechaDesde = document.getElementById('filter-fecha-desde').value;
        const fechaHasta = document.getElementById('filter-fecha-hasta').value;

        let filteredData = [...this.app.demandaData];
        if (estado) filteredData = filteredData.filter(d => d.estado === estado);
        if (prioridad) filteredData = filteredData.filter(d => d.prioridad === prioridad);
        if (fechaDesde) filteredData = filteredData.filter(d => new Date(d.fechaCreacion) >= new Date(fechaDesde));
        if (fechaHasta) filteredData = filteredData.filter(d => new Date(d.fechaCreacion) <= new Date(fechaHasta));
        this.updateDemandaTable(filteredData);
    }

    clearFilters() {
        document.getElementById('filter-estado').value = '';
        document.getElementById('filter-prioridad').value = '';
        document.getElementById('filter-fecha-desde').value = '';
        document.getElementById('filter-fecha-hasta').value = '';
        this.app.loadDemandaTable();
    }

    updateDemandaTable(data) {
        const tableBody = document.getElementById('demanda-table-body');
        const session = window.Auth && window.Auth.getSession ? window.Auth.getSession() : null;
        const isContratista = session && session.role === 'contratista';
        tableBody.innerHTML = data.map(demanda => `
            <tr class="hover:bg-gray-50 ${isContratista ? 'cursor-pointer' : ''}" data-id="${demanda.id}">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#${demanda.id}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${demanda.titulo}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${demanda.cliente}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="status-badge status-${demanda.estado}">${this.app.capitalizeFirst(demanda.estado)}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="priority-badge priority-${demanda.prioridad}">${this.app.capitalizeFirst(demanda.prioridad)}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${this.app.formatDate(demanda.fechaCreacion)}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium ${isContratista ? 'hidden' : ''}">
                    <button onclick="app.editDemanda(${demanda.id})" class="text-primary-600 hover:text-primary-900 mr-3">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="app.deleteDemanda(${demanda.id})" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');

        if (isContratista) {
            tableBody.querySelectorAll('tr').forEach(tr => {
                tr.addEventListener('click', () => {
                    const id = tr.getAttribute('data-id');
                    const demanda = data.find(d => String(d.id) === String(id));
                    openOfferDrawer(demanda ? demanda.titulo : 'Demanda');
                    // Guardar id actual para postular
                    window.currentOfferDemandaId = demanda ? demanda.id : null;
                });
            });
        }
    }
}

// Global functions for modal control
function openDemandaModal() {
    const modal = document.getElementById('demanda-modal');
    modal.classList.remove('hidden');
    modal.classList.add('fade-in');
}

function closeDemandaModal() {
    const modal = document.getElementById('demanda-modal');
    modal.classList.add('hidden');
    modal.classList.remove('fade-in');
}

// Oferta (contratista)
function openOfferDrawer(title) {
    const drawer = document.getElementById('offer-drawer');
    const titleEl = document.getElementById('offer-title');
    if (titleEl) titleEl.textContent = title || 'Demanda';
    if (drawer) {
        drawer.classList.remove('translate-x-full');
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(drawer, { x: 320, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' });
        }
    }
}

function closeOfferDrawer() {
    const drawer = document.getElementById('offer-drawer');
    if (drawer) {
        if (typeof gsap !== 'undefined') {
            gsap.to(drawer, { x: 320, opacity: 0.9, duration: 0.2, ease: 'power2.in', onComplete: () => drawer.classList.add('translate-x-full') });
        } else {
            drawer.classList.add('translate-x-full');
        }
    }
}

function submitOffer() {
    const contact = document.getElementById('offer-contact').value.trim();
    const description = document.getElementById('offer-description').value.trim();
    const message = document.getElementById('offer-message').value.trim();
    const demandaId = window.currentOfferDemandaId;
    const session = window.Auth && window.Auth.getSession ? window.Auth.getSession() : null;
    if (!session || session.role !== 'contratista') {
        return window.app && window.app.showNotification('Debes ser contratista para postular', 'error');
    }
    if (!demandaId) return;
    const application = {
        id: Date.now(),
        demandaId,
        contratista: { email: session.email },
        contact,
        description,
        message,
        fecha: new Date().toISOString()
    };

    if (window.demandaManager) {
        window.demandaManager.addApplication(String(demandaId), application);
    }
    closeOfferDrawer();
    window.app && window.app.showNotification('Postulación enviada', 'success');
}

// Ver postulaciones (cliente)
function openApplicationsDrawer(demandaId) {
    const drawer = document.getElementById('applications-drawer');
    const list = document.getElementById('applications-list');
    if (!drawer || !list) return;
    const apps = window.demandaManager ? window.demandaManager.getApplicationsByDemanda(String(demandaId)) : [];
    list.innerHTML = apps.length ? apps.map(a => `
        <div class="border border-gray-200 rounded-md p-3">
            <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-gray-900">${a.contratista.email}</p>
                <span class="text-xs text-gray-500">${new Date(a.fecha).toLocaleString('es-CL')}</span>
            </div>
            <p class="text-sm text-gray-700 mt-1">${a.description || ''}</p>
            <p class="text-sm text-gray-600 mt-1">Contacto: ${a.contact || '-'}</p>
            ${a.message ? `<p class="text-sm text-gray-500 mt-1">Mensaje: ${a.message}</p>` : ''}
        </div>
    `).join('') : '<p class="text-sm text-gray-500">No hay postulaciones aún.</p>';

    drawer.classList.remove('translate-x-full');
    if (typeof gsap !== 'undefined') {
        gsap.fromTo(drawer, { x: 360, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' });
    }
}

function closeApplicationsDrawer() {
    const drawer = document.getElementById('applications-drawer');
    if (!drawer) return;
    if (typeof gsap !== 'undefined') {
        gsap.to(drawer, { x: 360, opacity: 0.9, duration: 0.2, ease: 'power2.in', onComplete: () => drawer.classList.add('translate-x-full') });
    } else {
        drawer.classList.add('translate-x-full');
    }
}

// Initialize demanda manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (window.app) {
            window.demandaManager = new DemandaManager(window.app);
        }
    }, 100);
});


