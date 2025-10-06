# ServiceHub - Plataforma de Gestión de Servicios

Una plataforma moderna y profesional para la gestión integral de servicios empresariales, desarrollada con HTML, Tailwind CSS y JavaScript vanilla.

## 🚀 Características

- **Dashboard Interactivo**: Métricas en tiempo real y actividad reciente
- **Gestión de Demanda**: CRUD completo para demandas de servicios
- **Diseño Responsive**: Optimizado para desktop, tablet y móvil
- **Interfaz Moderna**: Diseño limpio con Tailwind CSS
- **Almacenamiento Local**: Datos persistentes en localStorage
- **Navegación Intuitiva**: SPA (Single Page Application) con JavaScript

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **Tailwind CSS**: Framework de utilidades para diseño
- **JavaScript ES6+**: Funcionalidades interactivas
- **Font Awesome**: Iconografía profesional
- **Google Fonts**: Tipografía Inter para mejor legibilidad

## 📦 Instalación

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd service-hub
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🎯 Uso

### Dashboard Principal
- Visualiza métricas clave de demandas
- Accede a actividad reciente
- Utiliza acciones rápidas para navegación

### Gestión de Demanda
- **Crear**: Nuevas demandas con formulario completo
- **Filtrar**: Por estado, prioridad y fechas
- **Editar**: Modificar demandas existentes
- **Eliminar**: Con confirmación de seguridad

### Navegación
- Menú responsive con navegación móvil
- Secciones modulares (Dashboard, Demanda, Servicios, Reportes)
- Transiciones suaves entre secciones

## 📁 Estructura del Proyecto

```
service-hub/
├── index.html              # Página principal
├── package.json            # Configuración y dependencias
├── tailwind.config.js      # Configuración de Tailwind
├── postcss.config.js       # Configuración de PostCSS
├── public/
│   └── favicon.ico        # Icono de la aplicación
└── src/
    ├── styles/
    │   └── main.css       # Estilos principales con Tailwind
    └── js/
        ├── app.js         # Aplicación principal
        ├── dashboard.js   # Módulo de dashboard
        └── demanda.js     # Módulo de gestión de demanda
```

## 🎨 Personalización

### Colores
Los colores principales se pueden modificar en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#3b82f6',  // Color principal
    600: '#2563eb',  // Color hover
    // ... más variaciones
  }
}
```

### Datos de Ejemplo
Los datos iniciales se encuentran en `src/js/app.js` en el método `loadDemandaData()`.

## 🔧 Scripts Disponibles

- `npm run dev`: Servidor de desarrollo con live-reload
- `npm run build`: Construcción para producción
- `npm start`: Iniciar servidor de producción

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop**: 1024px y superior
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🚀 Despliegue

### Opción 1: Servidor Estático
```bash
npm run build
# Subir archivos a cualquier servidor web
```

### Opción 2: Vercel/Netlify
```bash
# Conectar repositorio a Vercel o Netlify
# Despliegue automático en cada push
```

### Opción 3: GitHub Pages
```bash
# Configurar GitHub Actions para despliegue automático
```

## 🔮 Roadmap

### Próximas Funcionalidades
- [ ] Módulo de Servicios completo
- [ ] Sistema de Reportes y Analytics
- [ ] Integración con APIs externas
- [ ] Autenticación de usuarios
- [ ] Notificaciones push
- [ ] Modo oscuro
- [ ] Exportación de datos (PDF, Excel)

### Mejoras Técnicas
- [ ] PWA (Progressive Web App)
- [ ] Service Workers para offline
- [ ] Optimización de performance
- [ ] Testing automatizado
- [ ] CI/CD pipeline

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 👥 Equipo

- **Desarrollo Frontend**: HTML, Tailwind CSS, JavaScript
- **Diseño UX/UI**: Interfaz moderna y responsive
- **Arquitectura**: Modular y escalable

## 📞 Soporte

Para soporte técnico o consultas:
- Crear un issue en GitHub
- Contactar al equipo de desarrollo
- Revisar la documentación

---

**ServiceHub** - Simplificando la gestión de servicios empresariales 🚀