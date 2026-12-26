# 🌿 Herbaria

**Herbaria** es un e-commerce de plantas con foco en bienestar, conocimiento y uso consciente.

Comprar plantas no debería ser al azar ni confuso.
Herbaria busca ayudar a las personas a encontrar la planta ideal según su espacio, su estilo de vida y el momento que estén atravesando, a través de una experiencia simple, clara y guiada.

> **Elegí cómo querés sentirte. Nosotros te ayudamos a crecer.**

---

# 🚀 Demo

🔗 https://viverodigital-herbaria.vercel.app/

---

# 🧠 Descripción del proyecto

Herbaria es un proyecto frontend que simula una plataforma moderna de e-commerce de plantas, con fuerte enfoque en **UX, diseño visual y pensamiento de producto**.

La idea principal es construir una landing limpia, estética y funcional que permita al usuario elegir plantas sin sentirse abrumado por información técnica o catálogos desordenados.

En lugar de vender plantas de forma aleatoria, Herbaria propone una **selección guiada, clara y consciente**, priorizando la experiencia del usuario.

---

# 🎯 Objetivos del proyecto

## 🌿 Objetivos comerciales

* Facilitar la venta online de plantas
* Reducir el abandono de compra
* Diferenciarse de viveros tradicionales
* Crear una experiencia de compra moderna y simple

---

## 🌱 Objetivos de experiencia de usuario (UX)

* Evitar que el usuario se sienta perdido al elegir una planta
* Guiar la decisión de compra
* Simplificar el proceso de selección
* Generar confianza a través de información clara

---

## 📚 Objetivos de contenido

* Brindar información útil sobre plantas
* Educar sin abrumar
* Usar lenguaje accesible
* Posicionar a Herbaria como una marca que acompaña

---

## 🎨 Objetivos de marca

* Identidad joven y cercana
* Estética natural y minimalista
* Comunicación clara
* Enfoque en bienestar cotidiano
* Experiencia simple y confiable

---

# 👥 Público objetivo

**Edad:** 18 a 35 años
**Ubicación:** Principalmente urbana
**Perfil:** Jóvenes adultos que buscan incorporar plantas a su vida cotidiana de forma simple, estética y funcional.

### Características

* Viven en departamentos o espacios reducidos
* Consumen contenido digital
* Valoran el diseño y la experiencia
* No necesariamente tienen conocimientos sobre plantas
* Buscan soluciones prácticas

### Motivaciones

* Mejorar su espacio
* Incorporar verde al hogar
* Comprar con sentido
* Regalar algo significativo
* Sentirse más cómodos en su entorno

### Problemas que resuelve

* No saber qué planta elegir
* Miedo a que la planta se muera
* Información confusa
* Viveros tradicionales poco claros
* Falta de orientación en tiendas online

---

# 🧩 Estrategia de producto

Herbaria está pensada como una experiencia guiada, no como un catálogo tradicional.

Se prioriza:

* selección consciente
* filtros claros
* diseño minimalista
* navegación simple
* información accesible
* confianza en la compra

El objetivo es que elegir una planta sea **simple, intuitivo y agradable**.

---

# 🏪 Referencias de mercado

Plataformas analizadas como inspiración:

* https://plantasfaitful.com.ar
* https://www.herbarium.ar

Herbaria busca diferenciarse a través de:

* claridad visual
* enfoque UX
* comunicación cercana
* experiencia guiada

---

# 🛠 Tecnologías utilizadas

* React
* TypeScript
* CSS
* Responsive Design
* Vercel

---

# 🔁 Rediseño 2027 (rama `rediseno-estructura`)

Esta versión implementa la nueva estructura aprobada en los bocetos de Figma. Los estilos son neutros a propósito: la identidad visual final se aplica cambiando los tokens de `app/globals.css`.

* **Encontrá tu planta** (`/encontra-tu-planta`): test de 5 preguntas que recomienda 3 plantas y explica por qué. Reemplaza la recomendación al azar.
* **Catálogo** (`/plantas`): filtros por luz, cuidado, mascotas, tamaño y sensación, con varias opciones por grupo, contador por opción y filtros guardados en la URL.
* **Ficha de producto** (`/plantas/[slug]`): una página por planta, con título y descripción propios, "Es para vos si…", ficha rápida, maceta y plantas parecidas.
* **Compra** (`/compra`): carrito lateral, formulario de envío con errores accesibles, código de descuento y confirmación. Es simulada: no se cobra nada.
* **Accesibilidad**: aviso fijo en lugar de marquesina, respeto de "reducir movimiento", carrito y filtros mobile con `<dialog>` nativo (foco retenido y devuelto), sin contenido oculto hasta que corre JavaScript.
* **SEO**: metadatos por página, `sitemap.xml`, `robots.txt` y redirecciones desde las páginas viejas.
* Se marcaron como no aptas para mascotas la lavanda, la menta y el coleo (tóxicas para gatos y perros según la ASPCA).

---

# ✨ Funcionalidades

* Landing page moderna
* Grid de productos
* Secciones informativas
* Métricas de confianza
* Footer con navegación
* Diseño responsive
* Interfaz limpia y minimalista

---

# 📐 Proceso de desarrollo

1. Definición de objetivos
2. Brief del proyecto
3. Estructura de navegación
4. Wireframes
5. Línea gráfica
6. Propuesta de diseño
7. Desarrollo frontend
8. Pruebas y ajustes
9. Demo final

---

# 📸 Capturas

* Hero
  <img width="1900" height="791" alt="image" src="https://github.com/user-attachments/assets/bcc0894b-836e-4a3e-90c9-623adc1e3606" />

* Productos
  <img width="1886" height="861" alt="image" src="https://github.com/user-attachments/assets/784f724d-1206-482d-91d0-754f1482a116" />
  <img width="1887" height="860" alt="image" src="https://github.com/user-attachments/assets/317804c0-f519-4bc0-bb95-205fb26f261c" />

  <img width="1906" height="860" alt="image" src="https://github.com/user-attachments/assets/904181c5-09c3-4ad6-bc27-1598ca557636" />

---

# ⚙️ Instalación

```bash
git clone https://github.com/CamilaLadner/herbaria
cd herbaria
npm install
npm run dev
```

---

# 📚 Objetivos de aprendizaje

- Aplicar UX en proyectos reales
- Construir componentes escalables
- Diseñar interfaces modernas
- Practicar pensamiento de producto
- Optimizar decisiones de diseño antes de comenzar el desarrollo
- Crear por primera vez un brief y wireframes previos al código
- Entender la importancia de planificar la experiencia antes de programar

  Diagrama de flujo
  
   <img width="1484" height="655" alt="image" src="https://github.com/user-attachments/assets/9fbd330e-6f9f-47f7-8aab-97b4383c1f24" />

  Wireframe
  
   <img width="543" height="522" alt="image" src="https://github.com/user-attachments/assets/a7207c09-8770-4433-bbfb-16971a0188cb" />

---

# 📁 Documentación

El brief completo del proyecto se encuentra en:

```
/docs/herbaria-brief.md
/docs/diagramaDeFlujo.png
/docs/wireframe.png
```

---

# 👩‍💻 Autora

**Camila Ladner**
Desarrolladora Full Stack especializada en Frontend y UX/UI

🔗 Portfolio: https://camilaladner.vercel.app/

🔗 LinkedIn: https://www.linkedin.com/in/camila-ladner/

🔗 GitHub: https://github.com/CamilaLadner

---

# 🌿 Cierre

> Herbaria no es solo un e-commerce de plantas, es un proyecto enfocado en experiencia de usuario, diseño consciente y bienestar cotidiano.
