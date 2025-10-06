// Role-based UI adjustments
(function(){
    if (!window.Auth) return;
    const session = window.Auth.getSession();
    if (!session) return;

    const role = session.role; // 'contratista' | 'cliente'

    // Cambiar títulos según rol
    const dashboardTitle = document.querySelector('#dashboard-section h2');
    if (dashboardTitle) {
        dashboardTitle.textContent = role === 'contratista' ? 'Dashboard Contratista' : 'Dashboard Cliente';
    }

    const demandaHeader = document.querySelector('#demanda-section h2');
    if (demandaHeader) {
        demandaHeader.textContent = role === 'contratista' ? 'Solicitudes de Trabajo' : 'Peticiones de Trabajo';
    }

    // Ocultar creación/acciones para contratista en Demanda
    if (role === 'contratista') {
        const newBtn = document.getElementById('btn-nueva-demanda');
        if (newBtn) newBtn.classList.add('hidden');
        const accionesHeader = Array.from(document.querySelectorAll('#demanda-section th')).find(th => th.textContent.trim() === 'Acciones');
        if (accionesHeader) accionesHeader.classList.add('hidden');
        document.querySelectorAll('#demanda-section td:last-child').forEach(td => td.classList.add('hidden'));
        document.querySelectorAll('#demanda-table-body tr').forEach(tr => {
            tr.classList.add('cursor-pointer');
            tr.addEventListener('click', () => {
                const titleCell = tr.querySelector('td:nth-child(2)');
                const title = titleCell ? titleCell.textContent : 'Demanda';
                openOfferDrawer(title);
            });
        });
    }

    // Servicios: mostrar formulario solo a contratistas
    const svcFormWrapper = document.getElementById('servicio-form-wrapper');
    if (svcFormWrapper && role !== 'contratista') {
        svcFormWrapper.classList.add('hidden');
    }
})();
