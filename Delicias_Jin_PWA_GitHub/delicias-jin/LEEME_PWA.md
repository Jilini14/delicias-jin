# Delicias Jin — práctica PWA

Esta carpeta es la edición estática para publicar en GitHub Pages. Conserva el catálogo, filtros, favoritos, carrito, tema y formularios del sitio original. No contiene servidor Python ni base de datos: no envía mensajes ni cotizaciones reales. Los formularios validan los campos y muestran claramente esa limitación. Los productos y sus imágenes, páginas y recursos se precargan tras la primera visita con conexión.

## 1. Ejecutar con Live Server
1. Extrae el ZIP. Abre en VS Code la carpeta `delicias-jin` (donde está `index.html`).
2. En Extensiones (Ctrl+Shift+X) instala **Live Server**, de Ritwick Dey.
3. Clic derecho en `index.html` → Open with Live Server. Abre Chrome en el enlace local (por ejemplo http://127.0.0.1:5500/). No abras con doble clic ni `file://`.
4. Abre F12 → Application (Aplicación) → Manifest y comprueba nombre, iconos y modo standalone. En Service Workers verifica activated y running. En Cache Storage comprueba la caché del proyecto. Si aparece una versión antigua, borra los datos del sitio y recarga en línea.
5. Marca Offline en Service Workers y recarga. Recorre inicio, catálogo, un producto, carrito y favoritos. Quita Offline para continuar.
6. Pulsa Instalar app o utiliza el menú de Chrome/Edge. Verifica la ventana independiente. En Android, menú de Chrome → Instalar aplicación; en iOS, Safari → Compartir → Añadir a pantalla de inicio. La opción depende del navegador.

## 2. Publicar en GitHub Pages (HTTPS)
**Usa esta carpeta estática**, no la versión completa con backend. Crea en https://github.com un repositorio público vacío llamado `delicias-jin` (sin README ni licencia inicial). En VS Code abre Terminal → New Terminal dentro de esta carpeta. Instala Git desde https://git-scm.com/ si falta.

```powershell
git --version
git config --global user.name "TU NOMBRE"
git config --global user.email "TU CORREO DE GITHUB"
git init
git add .
git commit -m "Delicias Jin PWA"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/delicias-jin.git
git push -u origin main
```

Cambia TU-USUARIO por tu nombre de usuario; usa el acceso al navegador cuando Git lo solicite. No compartas contraseñas o tokens. En GitHub → Settings → Pages → Source: Deploy from a branch → main → / (root) → Save. Cuando GitHub termine de publicar, abre el enlace que aparece en Pages. Su formato será `https://TU-USUARIO.github.io/delicias-jin/`. El archivo `index.html` debe estar directamente en la raíz del repositorio, no en una carpeta adicional.

Si ya tienes un repositorio, revisa primero `git remote -v` y utiliza el remoto correcto. Si deseas evitar comandos, puedes crear el repositorio y arrastrar los archivos y carpetas extraídos a Add file → Upload files; verifica que la estructura se conserve. No subas el ZIP como un único archivo.

## 3. Evidencias para entregar
- Captura del sitio abierto desde Live Server.
- Captura de Application → Manifest con los iconos.
- Captura de Application → Service Workers activo y Cache Storage.
- Captura del catálogo con Offline marcado y la página recargada; opcionalmente, muestra carrito o detalle.
- Captura de la app instalada y abierta en su propia ventana.
- Captura de Settings → Pages y enlace público real con HTTPS. Pruébalo en otro dispositivo.
- Informe Lighthouse: ejecuta Performance, Accessibility, Best Practices y SEO si no aparece PWA. Chrome retiró la categoría PWA de las versiones recientes de Lighthouse; valida instalación y modo sin conexión desde Application. Referencia: https://developer.chrome.com/blog/update-install-criteria
- Responde personalmente las cinco preguntas de reflexión del PDF de la práctica. Consulta el documento de reflexión sugerida del ZIP completo.

## 4. Archivos agregados o modificados
- `manifest.json`: nombre, iconos, inicio y ámbito relativo, modo independiente y colores.
- `icons/icon-192.png`, `icons/icon-512.png`: iconos derivados del logo original.
- `sw.js`: instalación de caché, activación y respuesta desde caché, sin guardar POST ni API. Contiene 66 entradas de caché (incluye raíz e index).
- `js/pwa.js`: registro del service worker, instalación y estado de red.
- `js/pwa-config.js`: configuración de edición estática.
- `css/pwa.css`: estilos de los nuevos controles.
- `offline.html`: respaldo para rutas no guardadas.
- Los seis HTML originales enlazan manifiesto, icono y scripts. Contacto y carrito no simulan envíos; conservan la validación.
- `.nojekyll`: publicación estática sin transformación Jekyll.

Las rutas relativas son una decisión intencional para que el mismo proyecto funcione tanto en localhost como en cualquier subdirectorio de GitHub Pages. Al editar archivos precacheados, cambia `v1` a `v2` en sw.js (y aumenta la versión en cambios posteriores), prueba localmente y vuelve a publicar con git add, git commit y git push.

## 5. Verificación realizada y pendiente
Se comprobó la sintaxis JavaScript con Node.js, manifiesto JSON, dimensiones reales de PNG, referencias locales de los siete HTML y simulación del service worker en raíz y subdirectorio (66 entradas, 12 productos, imágenes, navegación con parámetros, página offline, exclusión de POST y API). No equivale a una prueba real de instalación: el navegador del entorno bloqueó la navegación local. No se publicó en GitHub, no se ejecutó Lighthouse ni se obtuvo evidencia de una instalación real. Realiza los pasos de verificación anteriores en tu equipo.
