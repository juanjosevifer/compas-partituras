# Compás

PWA multilingüe pensada para tabletas Android. Las partituras PDF y MusicXML que cada persona abre para tocar se almacenan en IndexedDB del navegador local. El micrófono se procesa en el dispositivo; no se graba ni se envía audio. Los PDF enviados voluntariamente como propuestas se suben a Supabase para revisión y, si se aprueban, pasan al catálogo común.

## Funciones de esta versión

- Lector de PDF con navegación por páginas.
- Importación de MusicXML para extraer notas de la melodía principal.
- Detector monofónico de tono mediante Web Audio y seguimiento aproximado de la secuencia.
- Cambio automático de página según el progreso estimado de notas.
- Catálogos externos Mutopia, IMSLP y CPDL.
- Cuentas de usuario y formulario para enviar partituras PDF a revisión en Supabase.
- Contador de aportaciones aprobadas gestionado por el backend; el lector se desbloquea tras dos aprobaciones.
- Catálogo común que muestra únicamente propuestas aprobadas.
- Selector de idioma: español, inglés, francés y alemán.
- Instalación como PWA desde Chrome para Android.

## Límites conocidos

- Para abrir PDF y usar el micrófono hace falta HTTPS y conexión a Internet (PDF.js se carga desde CDN). La pantalla de la aplicación puede quedar en caché; el motor PDF y las fuentes web requieren conexión.
- El seguimiento es una primera aproximación monofónica. Funciona mejor con la melodía principal tocada con claridad; no es todavía un sistema robusto de alineación polifónica para piano con pedal, acompañamiento o ruido ambiental.
- Para vincular una partitura, el PDF y el MusicXML deben ser de la misma edición. El cambio de página estima la ubicación proporcional de las notas, no lee automáticamente los saltos de sistema impresos en el PDF.
- El proyecto de prueba de Compás ya está conectado a Supabase. Si haces una copia propia, crea tu proyecto, ejecuta `supabase/migrations/202611290001_compas_backend.sql` y configura `supabase/config.js` con tu URL y clave pública. La lectura queda bloqueada mientras el backend no esté configurado o la cuenta no tenga dos aportaciones aprobadas.
- Cada propuesta requiere revisión manual en Supabase Studio. La revisión debe confirmar que el PDF contiene una partitura y que esa edición puede redistribuirse legalmente. El PDF se valida por tipo, tamaño y firma básica antes de enviarlo; eso no sustituye la revisión humana.
- Supabase calcula las dos aprobaciones desde los registros del usuario; la página no permite modificar ese contador. Como en cualquier aplicación web estática, una persona experta podría modificar el código que ejecuta en su propio navegador, pero no puede falsificar aprobaciones en el backend.
- El plan gratuito de Supabase tiene límites de almacenamiento y puede pausar proyectos con poca actividad. Comprueba sus límites actuales antes de depender de él para un uso público continuo.
- El catálogo enlaza a sitios externos; cada archivo tiene condiciones de uso propias. Comprueba la licencia antes de redistribuir una partitura.

## Publicación

El contenido estático puede publicarse con GitHub Pages. Configura Pages para publicar desde la rama principal, carpeta raíz. El sitio debe servirse por HTTPS para conceder acceso al micrófono e instalarse como PWA.

## Fuentes de partituras abiertas

- Mutopia Project: https://www.mutopiaproject.org/
- IMSLP: https://imslp.org/wiki/Main_Page
- Choral Public Domain Library: https://www.cpdl.org/wiki/
