# Compás

PWA en español pensada para tabletas Android. La partitura PDF y el MusicXML se almacenan únicamente en IndexedDB del navegador local. El micrófono se procesa en el dispositivo; no se graba ni se envía audio.

## Funciones de esta versión

- Lector de PDF con navegación por páginas.
- Importación de MusicXML para extraer notas de la melodía principal.
- Detector monofónico de tono mediante Web Audio y seguimiento aproximado de la secuencia.
- Cambio automático de página según el progreso estimado de notas.
- Catálogos externos Mutopia, IMSLP y CPDL.
- Formulario de colaboración que conserva propuestas como borradores locales.
- Selector de idioma: español, inglés, francés y alemán.
- Instalación como PWA desde Chrome para Android.

## Límites conocidos

- Para abrir PDF y usar el micrófono hace falta HTTPS y conexión a Internet (PDF.js se carga desde CDN). La pantalla de la aplicación puede quedar en caché; el motor PDF y las fuentes web requieren conexión.
- El seguimiento es una primera aproximación monofónica. Funciona mejor con la melodía principal tocada con claridad; no es todavía un sistema robusto de alineación polifónica para piano con pedal, acompañamiento o ruido ambiental.
- Para vincular una partitura, el PDF y el MusicXML deben ser de la misma edición. El cambio de página estima la ubicación proporcional de las notas, no lee automáticamente los saltos de sistema impresos en el PDF.
- La sección de colaboración todavía guarda borradores solo en el navegador. El requisito de aportar dos partituras aceptadas antes de usar la app aún no está activo: para aplicarlo de forma verificable hacen falta cuentas o identidad de usuario, un backend compartido, almacenamiento de archivos y revisión de licencias. GitHub Pages por sí solo no puede aceptar ni validar esos envíos.
- El catálogo enlaza a sitios externos; cada archivo tiene condiciones de uso propias. Comprueba la licencia antes de redistribuir una partitura.

## Publicación

El contenido estático puede publicarse con GitHub Pages. Configura Pages para publicar desde la rama principal, carpeta raíz. El sitio debe servirse por HTTPS para conceder acceso al micrófono e instalarse como PWA.

## Fuentes de partituras abiertas

- Mutopia Project: https://www.mutopiaproject.org/
- IMSLP: https://imslp.org/wiki/Main_Page
- Choral Public Domain Library: https://www.cpdl.org/wiki/
