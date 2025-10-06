// Servicios (frontend-only, localStorage)
(function(){
    const STORAGE_KEY = 'servicehub-servicios';

    function loadServicios() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (_) { return []; }
    }
    function saveServicios(items) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }

    function renderServicios(list) {
        const container = document.getElementById('servicios-list');
        if (!container) return;
        container.innerHTML = '';
        const session = window.Auth && window.Auth.getSession ? window.Auth.getSession() : null;
        const isContratista = session && session.role === 'contratista';

        list.forEach((svc, idx) => {
            const item = document.createElement('div');
            item.className = 'py-4';
            item.innerHTML = `
                <div class="flex items-start justify-between">
                    <div>
                        <h4 class="text-base font-semibold text-gray-900">${svc.titulo}</h4>
                        <p class="text-sm text-gray-500">${svc.categoria || 'sin categoría'} • $${Number(svc.precio).toLocaleString('es-CL')}</p>
                    </div>
                    <button class="text-sm text-primary-600 hover:text-primary-800 toggle-details">Detalles</button>
                </div>
                <div class="details hidden mt-3 rounded-md border border-gray-200 p-3 bg-gray-50">
                    <p class="text-sm text-gray-700 mb-2">${svc.descripcion || 'Sin descripción'}</p>
                    <div class="flex items-center justify-between">
                        <span class="text-xs px-2 py-1 rounded-full ${svc.disponible ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}">${svc.disponible ? 'Disponible' : 'No disponible'}</span>
                        ${isContratista ? `<div class="space-x-2">
                            <button class="text-xs px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded edit">Editar</button>
                            <button class="text-xs px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded delete">Eliminar</button>
                        </div>` : ''}
                    </div>
                </div>
            `;

            container.appendChild(item);

            const details = item.querySelector('.details');
            const toggle = item.querySelector('.toggle-details');
            toggle.addEventListener('click', () => {
                const isHidden = details.classList.contains('hidden');
                if (isHidden) {
                    details.classList.remove('hidden');
                    if (typeof gsap !== 'undefined') {
                        gsap.fromTo(details, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.25, ease: 'power1.out' });
                    }
                } else {
                    if (typeof gsap !== 'undefined') {
                        gsap.to(details, { height: 0, opacity: 0, duration: 0.2, ease: 'power1.in', onComplete: () => details.classList.add('hidden') });
                    } else {
                        details.classList.add('hidden');
                    }
                }
            });

            const editBtn = item.querySelector('.edit');
            const delBtn = item.querySelector('.delete');
            if (editBtn) {
                editBtn.addEventListener('click', () => {
                    const titulo = prompt('Nuevo título', svc.titulo);
                    if (titulo === null) return;
                    const precio = prompt('Nuevo precio', svc.precio);
                    if (precio === null) return;
                    svc.titulo = titulo.trim();
                    svc.precio = Number(precio);
                    const items = loadServicios();
                    items[idx] = svc;
                    saveServicios(items);
                    renderServicios(items);
                    window.app && window.app.showNotification('Servicio actualizado', 'success');
                });
            }
            if (delBtn) {
                delBtn.addEventListener('click', () => {
                    if (!confirm('¿Eliminar este servicio?')) return;
                    const items = loadServicios();
                    items.splice(idx, 1);
                    saveServicios(items);
                    renderServicios(items);
                    window.app && window.app.showNotification('Servicio eliminado', 'success');
                });
            }
        });

        if (list.length === 0) {
            container.innerHTML = '<p class="text-sm text-gray-500">No hay servicios publicados aún.</p>';
        }
    }

    function applyFilter() {
        const text = document.getElementById('svc-filter-text').value.toLowerCase();
        const disp = document.getElementById('svc-filter-disponible').value;
        const items = loadServicios();
        const filtered = items.filter(s => {
            const matchText = !text || (s.titulo.toLowerCase().includes(text) || (s.categoria||'').toLowerCase().includes(text));
            const matchDisp = !disp || String(s.disponible) === disp;
            return matchText && matchDisp;
        });
        renderServicios(filtered);
    }

    // Setup eventos
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('servicio-form');
        const applyBtn = document.getElementById('svc-apply-filter');
        if (applyBtn) applyBtn.addEventListener('click', applyFilter);

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const session = window.Auth && window.Auth.getSession ? window.Auth.getSession() : null;
                if (!session || session.role !== 'contratista') {
                    return window.app && window.app.showNotification('Solo contratistas pueden publicar servicios', 'error');
                }
                const nuevo = {
                    id: Date.now(),
                    titulo: document.getElementById('svc-titulo').value.trim(),
                    categoria: document.getElementById('svc-categoria').value.trim(),
                    precio: Number(document.getElementById('svc-precio').value),
                    descripcion: document.getElementById('svc-descripcion').value.trim(),
                    disponible: document.getElementById('svc-disponible').checked
                };
                const items = loadServicios();
                items.unshift(nuevo);
                saveServicios(items);
                form.reset();
                renderServicios(items);
                window.app && window.app.showNotification('Servicio publicado', 'success');
            });
        }

        // Inicializar lista
        renderServicios(loadServicios());
    });
})();

