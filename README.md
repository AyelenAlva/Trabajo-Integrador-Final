# 📸 Notas con imágenes

**App móvil para guardar notas acompañadas de una foto, tomada con la cámara o elegida desde la galería.**

Permite crear, ver, editar y eliminar notas. Todo queda guardado en el dispositivo, así que las notas se conservan aunque cierres la app. Funciona en **Android, iOS y web** a partir del mismo código.

Trabajo Integrador Final de la **Tecnicatura Superior en Desarrollo de Software Multiplataforma**.

![React Native](https://img.shields.io/badge/React_Native-0.81-20232a?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-SDK_54-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white)
![iOS](https://img.shields.io/badge/iOS-000000?logo=apple&logoColor=white)
![Web](https://img.shields.io/badge/Web-4285F4?logo=googlechrome&logoColor=white)

---

## 📱 Capturas

**Lista de notas · Detalle · Nueva nota**

![Pantallas de la app](docs/capturas/pantallas.png)

**Modo oscuro**

![Modo oscuro](docs/capturas/modo-oscuro.png)

---

## ✨ Funcionalidades

- **Crear notas** con título, descripción e imagen.
- **Cámara y galería:** sacá una foto en el momento o elegí una existente, con recorte en formato 4:3. La app pide el permiso de cámara cuando hace falta.
- **Listado con miniaturas** y fecha de cada nota, ordenado de la más nueva a la más vieja.
- **Detalle de la nota** con la imagen en tamaño completo.
- **Edición** del título, la descripción o la imagen.
- **Eliminación con confirmación**, adaptada a cada plataforma (diálogo nativo en el celular y `confirm` en web).
- **Guardado local** con AsyncStorage: las notas no se pierden al cerrar la app.
- **Modo claro y oscuro** según la configuración del sistema.

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| **React Native + Expo** | Base de la app multiplataforma |
| **TypeScript** | Tipado del código y del modelo de datos |
| **Expo Router** | Navegación por archivos, con rutas dinámicas (`/note/[id]`, `/edit/[id]`) |
| **expo-camera · expo-image-picker** | Cámara, galería y permisos |
| **AsyncStorage** | Guardado de las notas en el dispositivo |
| **React Native Web** | Versión para navegador |

---

## 📁 Estructura

```
├── app/
│   ├── _layout.tsx       # Navegación principal (Stack)
│   ├── index.tsx         # Lista de notas
│   ├── create.tsx        # Crear nota
│   ├── note/[id].tsx     # Detalle de una nota
│   └── edit/[id].tsx     # Editar una nota
├── components/
│   ├── NoteCard.tsx      # Tarjeta de la lista con miniatura
│   └── PhotoCapture.tsx  # Cámara, galería y vista previa
├── services/
│   └── storage.ts        # CRUD de notas con AsyncStorage
└── constants/
    └── theme.ts          # Colores, espaciados y sombras (claro y oscuro)
```

### Modelo de datos

```ts
interface Note {
  id: string;
  title: string;
  description: string;
  imageUri: string;
  date: string; // fecha de creación o de la última edición
}
```

---

## 🚀 Instalación y uso

### Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- La app **Expo Go** en tu celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) · [iOS](https://apps.apple.com/app/expo-go/id982107779)), para probarla en un dispositivo real

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/AyelenAlva/Trabajo-Integrador-Final.git
cd Trabajo-Integrador-Final

# 2. Instalar dependencias
npm install

# 3. Iniciar la app
npx expo start
```

### Probarla

- **En el celular:** escaneá el código QR que aparece en la terminal con Expo Go (en iPhone, con la cámara).
- **En el navegador:** presioná `w` en la terminal, o ejecutá `npm run web`.
- **En un emulador:** presioná `a` para Android o `i` para iOS.

---

## 👩‍💻 Autora

**Cristal Ayelén Alva** · Desarrolladora Full Stack

[LinkedIn](https://www.linkedin.com/in/cristal-ayelen-alva-91a010238) · [GitHub](https://github.com/AyelenAlva)
