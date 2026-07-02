# 🍽️ Come Bien UCV

> Tu guía nutricional universitaria — Universidad César Vallejo

Aplicación web mobile-first para estudiantes de la UCV, enfocada en alimentación saludable. Permite explorar restaurantes cercanos al campus, consultar menús por horario (desayuno, almuerzo, cena), ver información nutricional detallada de cada plato, y guardar favoritos.

## 🚀 Demo

Abre `index.html` en tu navegador o visita: `https://tu-usuario.github.io/ComeBienUCV`

## ✨ Características

- 📍 **5 restaurantes** cercanos al campus con info completa
- 🍽️ **60+ platos** con información nutricional detallada
- 🌅☀️🌙 **Menús por horario**: Desayuno, Almuerzo y Cena
- 📊 **Info nutricional**: Calorías, proteínas, carbohidratos, grasas, fibra
- ❤️ **Favoritos**: Guarda platos y restaurantes
- 🕐 **Horarios en tiempo real**: Indicador abierto/cerrado
- 💡 **Consejos nutricionales** para estudiantes
- 🎨 **Avatar personalizable** con emojis y colores
- 🌙 **Modo oscuro**
- 🔍 **Búsqueda inteligente** de platos y restaurantes
- 📱 **100% Responsive** (mobile-first)
- ✨ **Animaciones** y micro-interacciones

## 🛠️ Tecnologías

- HTML5 + CSS3 + JavaScript (ES6+)
- Bootstrap 5.3 (CSS Grid + Icons)
- Google Fonts (Inter + Nunito)
- LocalStorage (autenticación y persistencia)
- SPA con hash routing

## 📁 Estructura

```
ComeBienUCV/
├── index.html          # Entry point SPA
├── css/                # Estilos (design tokens, componentes, páginas)
├── js/
│   ├── data/           # Datos ficticios (restaurantes, platos, tips)
│   ├── services/       # Auth, Favoritos (LocalStorage)
│   ├── components/     # Navbar, Toast
│   ├── pages/          # 11 páginas de la app
│   ├── utils/          # Helpers
│   ├── router.js       # SPA Router
│   └── app.js          # Inicialización
└── assets/images/      # Logo y assets
```

## 🎓 Proyecto Académico

Desarrollado para la carrera de Nutrición de la Universidad César Vallejo.

---

Made with ❤️ for UCV students
