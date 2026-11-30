# Applecheck

Sitio web de catálogo y presentación comercial para **Applecheck**, enfocado en la exhibición de equipos iPhone (nuevos, reacondicionados y ofertas), accesorios y consulta directa por WhatsApp.

🔗 **Demo en vivo:** [brandonduce67.github.io/applecheck](https://brandonduce67.github.io/applecheck/)

## Características principales

* **Página de inicio (`index.html`)**: Carrusel principal (*hero*) con desplazamiento automático y pausa al pasar el cursor, grilla destacada de modelos, sección de accesorios esenciales, guía de compra en 3 pasos y bloque institucional.
* **Catálogo segmentado (`catalogo.html`)**: Secciones organizadas para equipos nuevos, reacondicionados y ofertas, con navegación horizontal mediante botones de desplazamiento.
* **Ficha dinámica de producto (`producto.html` + `detalle.js` + `productos.json`)**: Carga los datos de cada equipo según el parámetro `?id=` de la URL (modelo, color, capacidad, salud de batería, estado, precio y descripción) y genera un enlace de WhatsApp con el mensaje prearmado.
* **Sección de accesorios (`accesorios.html`)**: Catálogo de cargadores, audio y fundas con acceso directo a consulta por WhatsApp.
* **Diseño adaptable**: Estilos personalizados en CSS con ajustes *responsive* para escritorio y dispositivos móviles.

## Tecnologías utilizadas

* **HTML5** (estructura semántica multipágina)
* **CSS3** (flexbox, *scroll snap*, efectos *backdrop-filter* y *media queries*)
* **JavaScript (ES6+)** (manipulación del DOM, *Fetch API* sobre `productos.json`, `URLSearchParams` y control de carruseles/grillas)

## Estructura del proyecto

```text
Applecheck/
├── css/
│   └── styles.css
├── img/
├── accesorio(s) -> accesorios.html
├── app.js
├── catalogo.html
├── detalle.js
├── index.html
├── producto.html
├── productos.json
└── README.md
