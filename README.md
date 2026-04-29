# 👟 N.PEDIDOS — GORDITOO Baby Shoes (Catálogo 2026)

Este es un sistema de catálogo digital y gestión de pedidos desarrollado para **GORDITOO**, fábrica de calzado infantil no caminante. La aplicación permite a los clientes mayoristas explorar las líneas de productos de la temporada **Otoño - Invierno 2026** y armar pedidos de forma ágil.

## 🚀 Funcionalidades Principales

* **Catálogo Dinámico:** Carga de productos en tiempo real desde **Firebase Realtime Database**.
* **Buscador Inteligente:** Filtro rápido por número de artículo para agilizar la compra.
* **Gestión de Curvas:** Sistema de selección de talles (numeración) con opción de agregar curvas completas al carrito.
* **Carrito de Pedidos:** Resumen detallado con cálculo automático de totales (sin IVA).
* **Integración con WhatsApp:** Envío del pedido detallado directamente al representante de ventas.
* **Interfaz Elite:** Diseño minimalista, responsive (optimizado para móviles) y con preloader personalizado.
* **Visor de Imágenes:** Galería con zoom (modal) para apreciar los detalles de cada modelo.

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3 (Variables modernas y Flexbox/Grid) y JavaScript (ES6+).
* **Backend:** Firebase Realtime Database para la persistencia de datos.
* **Diseño:** Montserrat Fonts, iconos minimalistas y estética profesional.
* **Despliegue:** GitHub Pages.

## 📁 Estructura del Proyecto

* `index.html`: Estructura principal y secciones de la App.
* `styles.css`: Estilos, animaciones del preloader y diseño responsive.
* `script.js`: Lógica de conexión a Firebase, manejo del carrito y buscador.
* `firebase-config.js`: Configuración de la instancia de base de datos (ignorado en commits públicos por seguridad).
* `/fotos`: Repositorio de imágenes de productos y recursos visuales.

## 🛡️ Seguridad
Se implementaron reglas de seguridad en Firebase para permitir la **lectura pública** del catálogo pero restringir la **escritura** únicamente a usuarios autorizados, protegiendo así la integridad de los precios y el stock.

---
Desarrollado por **Angel Calveira** — Santa Fe, Argentina.  
*Web Development Student & Wholesale Systems Administrator.*