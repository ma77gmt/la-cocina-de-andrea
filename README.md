# 🍰 Andrea’s Bakery — Web de Alta Repostería

Aplicación web desarrollada con **React + Vite + TailwindCSS** para mostrar un catálogo de productos de alta repostería, destacando la identidad de marca, la experiencia visual y la conversión mediante contacto directo por WhatsApp.

---

## 🚀 Demo

---

## 🧠 Objetivo del proyecto

Crear una web moderna y elegante para un negocio de repostería artesanal que:

* Refuerce la **identidad de marca premium**
* Permita explorar productos de forma clara
* Muestre detalles (ingredientes, alérgenos, etc.)
* Facilite el contacto directo mediante **WhatsApp**
* Sea visualmente atractiva y responsive

---

## 🛠️ Tecnologías utilizadas

* ⚛️ React
* ⚡ Vite
* 🎨 Tailwind CSS
* 🧠 JavaScript (ES6+)
* 💬 Integración con WhatsApp (wa.me)

---

## 📁 Estructura del proyecto

```
src/
│
├── assets/              # Imágenes de productos
├── components/          # Componentes reutilizables
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── CakeCard.jsx
│   ├── CategoryFilter.jsx
│   ├── FeaturedProduct.jsx
│   ├── BrandStory.jsx
│   └── ProductModal.jsx
│
├── data/
│   └── cakes.js         # Datos de productos (catálogo)
│
├── pages/
│   └── Home.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ✨ Funcionalidades principales

### 🧁 Catálogo de productos

* Visualización en grid responsive
* Tarjetas con diseño premium
* Hover con interacción visual

### 🔍 Filtro por categorías

* Nata y fruta
* Chocolate
* Chocolate y fruta
* Especialidades
* Alfajores

### ⭐ Producto destacado

* Sección especial para el producto estrella (alfajores)

### 📄 Modal de detalle

Al hacer clic en un producto:

* Imagen ampliada
* Descripción
* Ingredientes
* Alérgenos
* Botón de contacto

### 💬 Integración con WhatsApp

* Contacto directo desde:

  * Cada producto
  * Sección de contacto
* Mensajes predefinidos para mejorar conversión

### 🎯 UX cuidada

* Scroll suave
* Modal con cierre:

  * botón
  * clic fuera
  * tecla ESC
* Bloqueo de scroll al abrir modal

---

## 🎨 Diseño

El diseño sigue una línea **elegante y minimalista**, inspirada en pastelerías boutique:

* Paleta de colores neutra y cálida
* Tipografías refinadas
* Uso de espacios amplios
* Imágenes como elemento principal de venta

---

## 📦 Instalación y uso

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

La app estará disponible en:

```
http://localhost:5173/
```

---

## ⚙️ Configuración importante

### WhatsApp

Actualizar el número en:

```jsx
https://wa.me/TUNUMERO
```

Formato correcto:

```
34600123456
```

Sin espacios ni símbolos.

---

## 📈 Posibles mejoras futuras

* 📱 Navbar responsive (menú hamburguesa)
* 💬 Botón flotante de WhatsApp
* 🖼️ Animaciones al hacer scroll
* 🛒 Sistema de pedidos más avanzado
* 🌐 Despliegue en producción
* 🧾 Panel de administración de productos

---

## 👨‍💻 Autor

Desarrollado por Matias

---

## 📄 Licencia

Este proyecto es de uso libre para fines educativos o comerciales.
