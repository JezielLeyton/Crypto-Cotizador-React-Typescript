# 💰 Cotizador de Criptomonedas - React + TypeScript

Aplicación web que permite consultar el precio actual de criptomonedas en tiempo real, utilizando la API de CryptoCompare. Desarrollada como parte de mi portafolio profesional, utilizando tecnologías modernas del ecosistema de React.

---

## 🧰 Tecnologías usadas

- ⚛️ **React** — Framework base para la interfaz de usuario
- 🟦 **TypeScript** — Tipado estático para mayor robustez
- 🧠 **Zustand** — Manejo de estado global simple y escalable
- 📏 **Zod** — Validación de esquemas y tipos para datos de la API
- 🎨 **CSS** — Estilos personalizados y responsivos
- 🪝 **Hooks personalizados** — para separación de lógica

---


## ⚙️ Instalación y uso

```bash
# Clona el repositorio
git clone https://github.com/tu-usuario/cripto-react-typescript.git
cd cripto-react-typescript

# Instala dependencias
npm install

# Inicia el servidor de desarrollo
npm run dev
```

---

## 📁 Estructura del proyecto

```bash
src/
├── components/     # Componentes reutilizables (CryptoPriceDisplay, Spinner, etc.)
├── data/           # Datos estáticos o mock (si aplica)
├── schema/         # Validaciones con Zod
├── services/       # Funciones para conexión con la API
├── store/          # Estado global con Zustand
├── types/          # Tipado global de la aplicación
├── App.tsx         # Componente principal
└── main.tsx        # Punto de entrada
```

---

## 🔐 Fuente de datos

Los precios de criptomonedas se obtienen de:

- 📡 [CryptoCompare API](https://min-api.cryptocompare.com)

---

## 📌 Funcionalidades principales

- Buscar criptomonedas y monedas fiat
- Consultar precios actualizados
- Mostrar datos como:
  - Precio actual
  - Precio más alto y bajo del día
  - Variación en 24 horas
  - Última actualización
- Indicador de carga (spinner) durante la consulta

---

## 📦 Scripts disponibles

```bash
npm run dev       # Inicia servidor de desarrollo
npm run build     # Compila para producción
npm run preview   # Previsualiza el build
```

---

## 👨‍💻 Autor

**Jeziel Leyton** — [LinkedIn](#) *(opcional: agrega tu perfil)*  
Analista de Sistemas | Desarrollador Frontend

---

## 📝 Licencia

Este proyecto está bajo la licencia MIT.  
Puedes usarlo y modificarlo libremente.

---

> 📌 *Este proyecto fue desarrollado con fines de aprendizaje y como parte de mi portafolio profesional. ¡Gracias por visitarlo!*