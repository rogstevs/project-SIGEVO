# ♻️ Documentación Unificada del Proyecto SIGEVO
> Sistema Integral de Gestión de Residuos Voluminosos

🌐 **Sitio del Proyecto:** [Proyecto SIGEVO](https://sigevo-proyect.netlify.app/)

---

## ⚠️ Aviso Legal (Disclaimer)
> **Este proyecto es actualmente un Prototipo Funcional de Alta Fidelidad.**
> 
> Debe entenderse que esta aplicación web **NO cuenta con una base de datos real, ni un servidor (backend) funcional, ni sistemas de autenticación seguros**. Todos los datos mostrados (rutas, agendamientos, usuarios y métricas) son simulados (`mocks`) y viven únicamente en la memoria temporal del navegador mediante el estado de React.
> 
> Para que este proyecto alcance un entorno productivo real, es indispensable desarrollar una arquitectura backend completa (ej. Node.js, Python/Django, Java), integrar una base de datos relacional/NoSQL, configurar servicios de almacenamiento en la nube para las evidencias fotográficas, implementar JWT/OAuth para la seguridad, entre otros componentes de infraestructura tecnológica estándar.

---

## 1.  Introducción

El presente documento unifica la descripción técnica, la arquitectura, la evolución y los flujos del prototipo web de alta fidelidad para el **Sistema de Gestión de Residuos Voluminosos (SIGEVO)**. 

El objetivo de la plataforma es optimizar y organizar la recolección de residuos voluminosos (como escombros, muebles viejos, colchones y RAEE) en la localidad de San Cristóbal (Bogotá), conectando a los ciudadanos, líderes comunitarios (Juntas de Acción Comunal - JAC), operadores de aseo y administradores de la UAESP.

---

## 2.  Evolución de la Madurez Tecnológica (TRL 1 al TRL 4)

El proyecto ha sido evaluado bajo la escala de Niveles de Madurez Tecnológica (TRL - Technology Readiness Levels), alcanzando satisfactoriamente un **TRL 4**:

* **TRL 1 (Investigación Básica):** Identificación del problema (gestión ineficaz de residuos, puntos críticos en San Cristóbal) y exploración del uso de metodologías ágiles (Scrum) y TIC en el sector público.
* **TRL 2 (Investigación Aplicada):** Ideación de la plataforma web. Creación del *Product Backlog*, estructuración de las **Épicas** y redacción de las **Historias de Usuario (HU)** definiendo a los actores del ecosistema.
* **TRL 3 (Prototipo Analítico/Baja Fidelidad):** Diseño de la arquitectura bidireccional (Portal Público vs. Panel Administrativo), creación de wireframes lógicos y definición de reglas de negocio para los flujos y filtros operativos.
* **TRL 4 (Entorno de Laboratorio / Alta Fidelidad):** Construcción del prototipo web interactivo (Frontend). Integración de UX/UI, navegación funcional y simulación de operatividad interactiva sobre datos de prueba.

---

## 3.  Arquitectura y Tecnologías

La plataforma se estructura en dos grandes entornos alojados en una *Single Page Application (SPA)*:
1. **Portal Público:** Orientado a ciudadanos y JAC. Enfoque mobile-first, accesible e intuitivo.
2. **Portal Operativo y Administrativo:** Panel privado robusto para operadores y Alcaldía Local.

### Stack Tecnológico Frontend:
* **Core:** `React 19` optimizado con `babel-plugin-react-compiler`.
* **Build Tool:** `Vite 8` para un empaquetado ultra-rápido y HMR en desarrollo.
* **Estilos e Interfaz:** `Tailwind CSS v4` y `PostCSS`.
* **Iconografía:** `lucide-react`.
* **Calidad de Código:** `ESLint v10`.

---

## 4.  Épicas y Módulos Principales

### EP-1: Módulo de Agendamiento
*Dirigido a: Habitantes de San Cristóbal.*
* **Página de Inicio & Orientación (HU-7):** Educación sobre disposición de residuos y llamados a la acción claros.
* **Formulario de Registro (HU-1):** Solicitud de recolección (tipo de residuo, dirección, foto).
* **Consulta de Estado:** Buscador para que el ciudadano rastree el progreso de su solicitud.

### EP-2: Georreferenciación y Seguimiento
*Dirigido a: Operadores de Aseo.*
* **Panel Centralizado (HU-3):** Interfaz para gestionar solicitudes activas con filtros de Estado, Barrio y Prioridad.
* **Cargue de Evidencia (HU-5):** Cierre del servicio adjuntando fotografía de respaldo.

### EP-3: Apropiación Ciudadana e Inteligencia de Negocio
*Dirigido a: Alcaldía Local y JAC.*
* **Reporte Comunitario (HU-8):** Alertas tempranas generadas por líderes de la JAC.
* **Mapa de Calor (HU-4):** Tablero para identificar puntos críticos de arrojo clandestino.
* **Panel de Estadísticas (HU-9):** Métricas sobre tiempos de respuesta y volumen de atención.

---

## 5.  Roles de Usuario y Funcionalidades (Flujos)

El sistema adapta su interfaz dependiendo del rol (simulado vía el estado `userRole`):

1. **Ciudadano:** Accede al agendamiento ("Wizard" por pasos), la guía de orientación y consulta el código de seguimiento (Ej: `SIG-089`).
2. **JAC:** Accede al formulario especializado de alerta temprana que exige contacto detallado, sector, y evidencia obligatoria.
3. **Operador:** Accede a la lista maestra de solicitudes para gestionar, filtrar y despachar las rutas del día.
4. **Administrador:** Tiene la visión de 'Control Total', incluyendo acceso a los mapas de calor y gráficas de eficiencia.

---

## 6.  Diseño y UX/UI (Estética Premium)

El diseño asegura que la comunidad y operadores adopten la herramienta con facilidad:
* **Jerarquía de la Información:** Formularios lógicos con separación visual (ej. validación de contacto de la JAC antes de pedir detalles del residuo).
* **Identidad Visual:** Paleta enfocada a la ecología (tonos `emerald-700` a `emerald-900`) contrastada con fondos limpios (`slate-50`), tipografía fuerte en mayúsculas (`font-black`) para denotar una herramienta operativa formal.
* **Microinteracciones:** Transiciones CSS, botones responsivos y *fade-ins* para una experiencia fluida.
* **Responsive Design:** Todas las pantallas operan perfectamente desde dispositivos móviles a escritorios.

---

## 7.  Proceso de Desarrollo Híbrido

El proyecto se construyó a partir de una sólida base de planificación por parte del equipo de desarrollo, apoyados en herramientas de Inteligencia Artificial(IA) como asistente de codificación. Es importante aclarar que todos los procesos realizados o sugeridos por la IA fueron estrictamente supervisados, validados y ajustados acorde a las especificaciones y necesidades del proyecto. La IA funcionó exclusivamente como una herramienta de apoyo a la codificación y no reemplazó el conocimiento técnico, el criterio arquitectónico ni la creatividad de los desarrolladores.

1. **Diseño y Planificación:**
   - Levantamiento de requisitos y definición del alcance del software.
   - Creación de un prototipo de baja fidelidad en **Figma**, el cual sirvió como la base fundamental y visual para la construcción del proyecto.
   - Planificación y diseño inicial de la arquitectura del software.
2. **Desarrollo Asistido por IA:**
   - **Codificación:** Traducción del diseño de Figma a código (React/Tailwind) utilizando IA como asistente.
   - **Arquitectura:** Refinamiento de la solución bidireccional SPA con manejo de estados para enrutamiento.
   - **Lógica de Simulación:** Programación de filtros reales trabajando sobre arreglos de datos (`mockRequests`) para validar usabilidad con operadores de aseo simulados.

---

## 8.  Estructura del Código y `Sigevo.jsx`

```text
project-SIGEVO/
├── src/
│   ├── assets/          # Imágenes estáticas (ej: Mapa.png)
│   ├── index.css        # Directivas de Tailwind
│   ├── main.jsx         # Punto de entrada de React
│   └── Sigevo.jsx       # 🌟 ARCHIVO CENTRAL (Lógica, rutas, modales y flujos)
```
> **Nota:** Para este prototipo, toda la lógica de rutas, estados globales y modales se ha centralizado en `src/Sigevo.jsx` mediante componentes funcionales internos (`HomeFlow`, `AgendamientoFlow`, `AdminListFlow`, etc.).

---

## 9. 🛠️ Instalación y Ejecución Local

1. Clona o descarga el repositorio.
2. Abre una terminal en la raíz (`project-SIGEVO`).
3. Instala las dependencias: `npm install`
4. Inicia el servidor de desarrollo: `npm run dev`
5. Abre en tu navegador `http://localhost:5173/`

---

## 10. ☁️ Despliegue y Hosting en Netlify

El prototipo se encuentra alojado públicamente utilizando **Netlify**, un proveedor de hosting moderno especializado en aplicaciones *Jamstack* (Frontend). 

### ¿Cómo funciona el Hosting Gratuito de Netlify para este proyecto?
Netlify ofrece un plan "Free Forever" (con un sistema de créditos actualizado a finales de 2024) ideal para prototipos Frontend sin backend:
* **Conexión Directa a Git:** Netlify se conecta al repositorio (GitHub/GitLab) y despliega automáticamente cada vez que se hace un `git push` a la rama principal.
* **Construcción en la Nube:** Netlify ejecuta automáticamente el comando de construcción (`npm run build`) generando la carpeta de producción (`dist`), que luego es distribuida globalmente mediante su Edge CDN.
* **Características del Plan Gratuito:** 
  * 300 créditos mensuales (suficientes para miles de visitas y decenas de despliegues de un prototipo).
  * Certificado HTTPS automático y gratuito (SSL).
  * Vistas previas de despliegue ilimitadas.
* **Adaptación al Proyecto:** Al ser un prototipo "SPA" en React/Vite, la configuración es nula. Netlify detecta automáticamente Vite, sabe cómo construir los archivos estáticos y gestiona todo el ciclo de vida sin configuraciones complejas de servidores web tradicionales (como Nginx o Apache).

---

## 11. Análisis del Proyecto según las 5 Métricas Principales de Calidad de Software

El proyecto SIGEVO ha sido diseñado y evaluado teniendo en cuenta las métricas estándar de calidad de software (basadas en modelos como ISO/IEC 25010):

1. **Funcionalidad / Confiabilidad:** El prototipo asegura el cumplimiento de los requerimientos clave (agendamiento, reportes, seguimiento) mediante flujos precisos. Las validaciones en los formularios y el manejo controlado del estado previenen fallos en la interacción y garantizan resultados consistentes durante la simulación.
2. **Usabilidad:** Diseño altamente centrado en el usuario con un enfoque *mobile-first*. La interfaz intuitiva, el contraste visual adecuado (estética premium) y la jerarquía clara de la información reducen la curva de aprendizaje, facilitando su adopción por parte de ciudadanos de diferentes edades y operadores técnicos.
3. **Eficiencia / Rendimiento:** Construida como una SPA (*Single Page Application*) con React y Vite, la plataforma minimiza el consumo de recursos. Los tiempos de carga son extremadamente rápidos, permitiendo transiciones fluidas entre las distintas vistas sin necesidad de recargar la página completa.
4. **Mantenibilidad:** El código fuente está estructurado de manera modular y declarativa. El uso de componentes funcionales de React y clases utilitarias de Tailwind CSS facilita la lectura, la actualización y la corrección de errores, permitiendo que el proyecto escale sin acumular una deuda técnica inmanejable.
5. **Portabilidad:** La aplicación web es completamente responsiva y *cross-browser*, lo que significa que opera perfectamente en cualquier dispositivo moderno (smartphones, tablets, PCs). Además, su arquitectura desacoplada y frontend estático permite despliegues sencillos y directos en casi cualquier plataforma de hosting web moderno (ej. Netlify).

---

## 12. Próximos Pasos (Hacia un TRL 7-9)

Para llevar este prototipo a un ambiente de producción real:
1. **Desarrollo Backend API:** Reemplazar el estado local en React por llamadas a una API RESTful o GraphQL.
2. **Base de Datos:** Implementar PostgreSQL o MongoDB para almacenar usuarios, roles y cientos de agendamientos históricos.
3. **Manejo de Rutas:** Implementar `react-router-dom` para navegación real por URL.
4. **Almacenamiento Cloud:** Usar AWS S3 o Cloudinary para guardar las evidencias fotográficas de manera eficiente.
5. **Autenticación:** Integración con sistemas de identidad (Firebase Auth, Auth0, etc.).
