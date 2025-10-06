// ServiceHub Main Application
class ServiceHubApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.demandaData = this.loadDemandaData();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDashboard();
        this.setupMobileMenu();
    }

    setupEventListeners() {
        // Navigation links
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.navigateToSection(section);
            });
        });

        // Mobile menu toggle
        const mobileMenuButton = document.querySelector('.mobile-menu-button');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.mobile-menu-button') && !e.target.closest('.mobile-menu')) {
                mobileMenu.classList.add('hidden');
            }
        });
    }

    navigateToSection(section) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.add('hidden');
        });

        // Show target section
        const targetSection = document.getElementById(`${section}-section`);
        if (targetSection) {
            targetSection.classList.remove('hidden');
            targetSection.classList.add('fade-in');
        }

        // Update navigation
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            link.classList.remove('active');
        });

        document.querySelectorAll(`[data-section="${section}"]`).forEach(link => {
            link.classList.add('active');
        });

        this.currentSection = section;

        // Load section-specific data
        this.loadSectionData(section);

        // Close mobile menu
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
        }
    }

    loadSectionData(section) {
        switch (section) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'demanda':
                this.loadDemandaTable();
                break;
            case 'servicios':
                this.loadServicios();
                break;
            case 'reportes':
                this.loadReportes();
                break;
        }
    }

    loadDashboard() {
        this.updateDashboardStats();
        this.loadRecentActivity();
    }

    updateDashboardStats() {
        const stats = this.calculateDashboardStats();
        
        document.getElementById('demandas-activas').textContent = stats.activas;
        document.getElementById('demandas-completadas').textContent = stats.completadas;
        document.getElementById('demandas-proceso').textContent = stats.proceso;
        document.getElementById('demandas-urgentes').textContent = stats.urgentes;
    }

    calculateDashboardStats() {
        const demandas = this.demandaData;
        
        return {
            activas: demandas.filter(d => d.estado === 'activa').length,
            completadas: demandas.filter(d => d.estado === 'completada').length,
            proceso: demandas.filter(d => d.estado === 'proceso').length,
            urgentes: demandas.filter(d => d.prioridad === 'urgente').length
        };
    }

    loadRecentActivity() {
        const activityContainer = document.getElementById('recent-activity');
        const recentDemandas = this.demandaData
            .sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion))
            .slice(0, 5);

        activityContainer.innerHTML = recentDemandas.map((demanda, index) => `
            <li class="relative pb-8 ${index === recentDemandas.length - 1 ? '' : 'border-l-2 border-gray-200'}">
                <div class="relative flex items-start space-x-3">
                    <div class="flex-shrink-0">
                        <div class="h-8 w-8 bg-primary-500 rounded-full flex items-center justify-center">
                            <i class="fas fa-clipboard-list text-white text-xs"></i>
                        </div>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div>
                            <div class="text-sm">
                                <span class="font-medium text-gray-900">${demanda.titulo}</span>
                                <span class="text-gray-500"> - ${demanda.cliente}</span>
                            </div>
                            <div class="mt-1 text-sm text-gray-500">
                                ${this.formatDate(demanda.fechaCreacion)} - 
                                <span class="status-badge status-${demanda.estado}">${this.capitalizeFirst(demanda.estado)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </li>
        `).join('');
    }

    loadDemandaTable() {
        const tableBody = document.getElementById('demanda-table-body');
        tableBody.innerHTML = this.demandaData.map(demanda => `
            <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#${demanda.id}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${demanda.titulo}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${demanda.cliente}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="status-badge status-${demanda.estado}">${this.capitalizeFirst(demanda.estado)}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="priority-badge priority-${demanda.prioridad}">${this.capitalizeFirst(demanda.prioridad)}</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${this.formatDate(demanda.fechaCreacion)}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onclick="app.editDemanda(${demanda.id})" class="text-primary-600 hover:text-primary-900 mr-3">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="app.deleteDemanda(${demanda.id})" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }

    loadServicios() {
        // Placeholder for servicios functionality
        console.log('Loading servicios...');
    }

    loadReportes() {
        // Placeholder for reportes functionality
        console.log('Loading reportes...');
    }

    setupMobileMenu() {
        // Mobile menu functionality is handled in setupEventListeners
    }

    // Utility methods
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Data management
    loadDemandaData() {
        const saved = localStorage.getItem('servicehub-demanda-data');
        if (saved) {
            return JSON.parse(saved);
        }
        
        // Default data
        return [
            {
                id: 1,
                titulo: 'Implementación de sistema CRM',
                descripcion: 'Necesitamos implementar un sistema CRM para gestionar nuestros clientes',
                cliente: 'Empresa ABC',
                estado: 'activa',
                prioridad: 'alta',
                fechaCreacion: '2024-01-15',
                fechaLimite: '2024-02-15'
            },
            {
                id: 2,
                titulo: 'Migración de datos',
                descripcion: 'Migrar datos del sistema legacy al nuevo sistema',
                cliente: 'Corporación XYZ',
                estado: 'proceso',
                prioridad: 'media',
                fechaCreacion: '2024-01-10',
                fechaLimite: '2024-01-30'
            },
            {
                id: 3,
                titulo: 'Soporte técnico urgente',
                descripcion: 'Problema crítico en el servidor de producción',
                cliente: 'Startup Tech',
                estado: 'activa',
                prioridad: 'urgente',
                fechaCreacion: '2024-01-20',
                fechaLimite: '2024-01-22'
            },
            {
                id: 4,
                titulo: 'Desarrollo de API',
                descripcion: 'Crear API REST para integración con terceros',
                cliente: 'Empresa DEF',
                estado: 'completada',
                prioridad: 'media',
                fechaCreacion: '2024-01-05',
                fechaLimite: '2024-01-25'
            },
            {
                id: 5,
                titulo: 'Auditoría de seguridad',
                descripcion: 'Realizar auditoría completa de seguridad del sistema',
                cliente: 'Banco GHI',
                estado: 'activa',
                prioridad: 'alta',
                fechaCreacion: '2024-01-18',
                fechaLimite: '2024-02-10'
            }
        ];
    }

    saveDemandaData() {
        localStorage.setItem('servicehub-demanda-data', JSON.stringify(this.demandaData));
    }

    // Demanda CRUD operations
    addDemanda(demandaData) {
        const newDemanda = {
            id: Math.max(...this.demandaData.map(d => d.id)) + 1,
            ...demandaData,
            estado: 'activa',
            fechaCreacion: new Date().toISOString().split('T')[0]
        };
        
        this.demandaData.push(newDemanda);
        this.saveDemandaData();
        
        if (this.currentSection === 'dashboard') {
            this.loadDashboard();
        } else if (this.currentSection === 'demanda') {
            this.loadDemandaTable();
        }
        
        this.showNotification('Demanda creada exitosamente', 'success');
    }

    editDemanda(id) {
        const demanda = this.demandaData.find(d => d.id === id);
        if (demanda) {
            // Open edit modal with demanda data
            this.openEditDemandaModal(demanda);
        }
    }

    deleteDemanda(id) {
        if (confirm('¿Estás seguro de que quieres eliminar esta demanda?')) {
            this.demandaData = this.demandaData.filter(d => d.id !== id);
            this.saveDemandaData();
            
            if (this.currentSection === 'dashboard') {
                this.loadDashboard();
            } else if (this.currentSection === 'demanda') {
                this.loadDemandaTable();
            }
            
            this.showNotification('Demanda eliminada exitosamente', 'success');
        }
    }

    openEditDemandaModal(demanda) {
        // Implementation for edit modal
        console.log('Opening edit modal for demanda:', demanda);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-md shadow-lg z-50 ${
            type === 'success' ? 'bg-green-500 text-white' :
            type === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ServiceHubApp();
});




