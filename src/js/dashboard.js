// Dashboard Management Module
class DashboardManager {
    constructor(app) {
        this.app = app;
        this.charts = {};
        this.init();
    }

    init() {
        this.setupDashboardInteractions();
        this.loadDashboardData();
    }

    setupDashboardInteractions() {
        // Add refresh button functionality
        this.addRefreshButton();
        
        // Add real-time updates simulation
        this.setupRealTimeUpdates();
    }

    addRefreshButton() {
        // Add refresh button to dashboard header
        const dashboardSection = document.getElementById('dashboard-section');
        const header = dashboardSection.querySelector('h2');
        
        if (header && !dashboardSection.querySelector('.refresh-btn')) {
            const refreshBtn = document.createElement('button');
            refreshBtn.className = 'refresh-btn ml-4 bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1 rounded-md text-sm transition-colors';
            refreshBtn.innerHTML = '<i class="fas fa-sync-alt mr-1"></i>Actualizar';
            refreshBtn.onclick = () => this.refreshDashboard();
            
            header.parentNode.insertBefore(refreshBtn, header.nextSibling);
        }
    }

    refreshDashboard() {
        const refreshBtn = document.querySelector('.refresh-btn');
        if (refreshBtn) {
            refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Actualizando...';
            refreshBtn.disabled = true;
        }

        // Simulate API call delay
        setTimeout(() => {
            this.loadDashboardData();
            
            if (refreshBtn) {
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt mr-1"></i>Actualizar';
                refreshBtn.disabled = false;
            }
            
            this.app.showNotification('Dashboard actualizado', 'success');
        }, 1000);
    }

    loadDashboardData() {
        this.updateStatsCards();
        this.loadRecentActivity();
        this.loadQuickActions();
    }

    updateStatsCards() {
        const stats = this.app.calculateDashboardStats();
        
        // Animate number changes
        this.animateNumberChange('demandas-activas', stats.activas);
        this.animateNumberChange('demandas-completadas', stats.completadas);
        this.animateNumberChange('demandas-proceso', stats.proceso);
        this.animateNumberChange('demandas-urgentes', stats.urgentes);
    }

    animateNumberChange(elementId, newValue) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const currentValue = parseInt(element.textContent) || 0;
        const difference = newValue - currentValue;
        
        if (difference === 0) return;

        const duration = 500; // milliseconds
        const steps = 20;
        const stepValue = difference / steps;
        const stepDuration = duration / steps;

        let currentStep = 0;
        const interval = setInterval(() => {
            currentStep++;
            const newDisplayValue = Math.round(currentValue + (stepValue * currentStep));
            element.textContent = newDisplayValue;
            
            if (currentStep >= steps) {
                clearInterval(interval);
                element.textContent = newValue;
            }
        }, stepDuration);
    }

    loadRecentActivity() {
        const activityContainer = document.getElementById('recent-activity');
        if (!activityContainer) return;

        const recentDemandas = this.app.demandaData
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
                                ${this.app.formatDate(demanda.fechaCreacion)} - 
                                <span class="status-badge status-${demanda.estado}">${this.app.capitalizeFirst(demanda.estado)}</span>
                                <span class="priority-badge priority-${demanda.prioridad} ml-2">${this.app.capitalizeFirst(demanda.prioridad)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </li>
        `).join('');
    }

    loadQuickActions() {
        // Add quick actions section if it doesn't exist
        const dashboardSection = document.getElementById('dashboard-section');
        let quickActionsContainer = dashboardSection.querySelector('.quick-actions');
        
        if (!quickActionsContainer) {
            quickActionsContainer = document.createElement('div');
            quickActionsContainer.className = 'quick-actions bg-white shadow-soft rounded-lg mt-6';
            quickActionsContainer.innerHTML = `
                <div class="px-4 py-5 sm:p-6">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Acciones Rápidas</h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button onclick="app.navigateToSection('demanda'); openDemandaModal();" class="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <div class="flex-shrink-0">
                                <div class="w-8 h-8 bg-primary-500 rounded-md flex items-center justify-center">
                                    <i class="fas fa-plus text-white"></i>
                                </div>
                            </div>
                            <div class="ml-3">
                                <p class="text-sm font-medium text-gray-900">Nueva Demanda</p>
                                <p class="text-sm text-gray-500">Crear una nueva demanda de servicio</p>
                            </div>
                        </button>
                        
                        <button onclick="app.navigateToSection('demanda')" class="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <div class="flex-shrink-0">
                                <div class="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                                    <i class="fas fa-list text-white"></i>
                                </div>
                            </div>
                            <div class="ml-3">
                                <p class="text-sm font-medium text-gray-900">Ver Demandas</p>
                                <p class="text-sm text-gray-500">Gestionar todas las demandas</p>
                            </div>
                        </button>
                        
                        <button onclick="app.navigateToSection('reportes')" class="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <div class="flex-shrink-0">
                                <div class="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                                    <i class="fas fa-chart-bar text-white"></i>
                                </div>
                            </div>
                            <div class="ml-3">
                                <p class="text-sm font-medium text-gray-900">Ver Reportes</p>
                                <p class="text-sm text-gray-500">Analizar métricas y estadísticas</p>
                            </div>
                        </button>
                    </div>
                </div>
            `;
            
            dashboardSection.querySelector('.border-4').appendChild(quickActionsContainer);
        }
    }

    setupRealTimeUpdates() {
        // Simulate real-time updates every 30 seconds
        setInterval(() => {
            if (this.app.currentSection === 'dashboard') {
                this.loadDashboardData();
            }
        }, 30000);
    }

    // Export dashboard data
    exportDashboardData() {
        const data = {
            stats: this.app.calculateDashboardStats(),
            recentActivity: this.app.demandaData
                .sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion))
                .slice(0, 10),
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dashboard-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.app.showNotification('Datos exportados exitosamente', 'success');
    }
}

// Initialize dashboard manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for app to be initialized
    setTimeout(() => {
        if (window.app) {
            window.dashboardManager = new DashboardManager(window.app);
        }
    }, 100);
});




