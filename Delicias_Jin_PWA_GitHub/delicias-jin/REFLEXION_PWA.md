# Preguntas de reflexión — Delicias Jin PWA

**Respuestas sugeridas: adapta los detalles a lo que realmente observes al probar la aplicación.**

1. **¿Qué fue lo que más aprendí al convertir mi sitio web en una PWA?**
   Aprendí que una página web puede convertirse en una aplicación sin tener que empezar de cero. Con el manifiesto se configura cómo se presenta la app, mientras que el service worker permite guardar recursos para consultar el catálogo de Delicias Jin sin depender siempre de internet.

2. **¿Qué paso me resultó más difícil y cómo logré resolverlo?**
   Un paso que requiere especial atención es configurar las rutas del service worker. El catálogo tiene varias páginas e imágenes, por lo que utilizar rutas relativas y comprobar que cada archivo exista ayuda a que funcione también al publicar en GitHub Pages. Después de realizar la práctica, anotaré cuál fue mi dificultad real y cómo la resolví.

3. **¿Qué diferencia noté entre mi sitio web original y la versión instalada como aplicación?**
   La diferencia que espero observar es que la versión PWA abre en una ventana independiente y permite consultar los postres guardados, aun sin conexión. Después de instalarla confirmaré cómo se ve y cómo se comporta respecto al sitio original.

4. **¿Qué errores cometí durante el proceso y qué aprendí de ellos?**
   Durante la preparación se identificaron riesgos como utilizar rutas absolutas que no coinciden con GitHub Pages o abrir el HTML directamente sin servidor local. Aprendí la importancia de revisar las rutas y los recursos de caché. Completaré esta respuesta con los errores que realmente encuentre en mis pruebas.

5. **¿Cómo podría mejorar mi PWA o aplicar lo aprendido en otros proyectos?**
   Podría conectar un servidor disponible por HTTPS para enviar cotizaciones y mensajes reales, incorporar avisos de actualización y mejorar el diseño de los iconos para distintos dispositivos. También puedo aplicar el manifiesto y el service worker a futuros catálogos o proyectos escolares que necesiten funcionar sin conexión.
