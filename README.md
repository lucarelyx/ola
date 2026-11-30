# OLÁ · De Cero a BCN

Prototipo visual para acompañar a estudiantes internacionales en sus primeros pasos en Barcelona. Es una demostración de frontend; no incluye backend ni autenticación.

## Empezar

    npm run dev

Abre http://localhost:3000.

## Rutas

- / — bienvenida y presentación del producto.
- /onboarding — cuestionario de siete preguntas y confirmación.
- /dashboard — progreso, respuestas del perfil y próximos pasos.
- /tramites — ocho guías.
- /tramites/[slug] — guías sobre NIE, TIE, empadronamiento, movilidad, tarjeta sanitaria, vivienda, cuenta bancaria y línea móvil.
- /checklist — tareas con filtros y progreso temporal.
- /buscar — búsqueda en guías, documentos y conceptos.

## Interacciones

El onboarding permite elegir opciones, avanzar, retroceder y revisar el resumen. Al terminar, el perfil y el progreso del checklist se guardan en el almacenamiento local del navegador. Siguen ahí al volver a abrir la página en el mismo navegador, pero no se sincronizan entre dispositivos ni se envían a un servidor. El buscador filtra al escribir; en el espacio de la aplicación, Cmd/Ctrl + K abre la búsqueda. La barra lateral se transforma en navegación inferior en móvil.

## Guías

Cada guía incluye organismo responsable, pasos, documentación, errores frecuentes y enlaces oficiales. Requisitos que varían según la situación aparecen como pendientes de validación. La tarifa de T-usual se presenta con el importe consultado para 2026 y un recordatorio de revisar el precio vigente.

## Comprobaciones

    npx tsc --noEmit
    npm run lint
    npm run build

Los iconos SVG están implementados localmente. No se añadieron dependencias.

## Publicar una demo en GitHub Pages

El workflow de `.github/workflows/deploy-pages.yml` publica la versión estática al hacer push a `main`.

1. Crea un repositorio vacío en GitHub (sin README inicial). En cuentas con GitHub Free, Pages requiere que el repositorio sea público.
2. En el repositorio, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente de publicación.
3. Conecta este checkout al repositorio y sube `main`:

       git remote add origin https://github.com/TU_USUARIO/NOMBRE_REPOSITORIO.git
       git add -A
       git commit -m "Prepare OLÁ for GitHub Pages"
       git push -u origin main

Cuando termine el workflow, GitHub mostrará el enlace en **Settings → Pages**. Los siguientes pushes a `main` publicarán los cambios automáticamente.
