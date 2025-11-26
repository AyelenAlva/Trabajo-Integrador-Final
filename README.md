#TP Final

## Descripción
Esta aplicación  permite a los usuarios gestionar notas  con imagenes.

La aplicación permite persistir los datos localmente en el dispositivo, asegurando que las notas se conserven entre sesiones.

## Funcionalidades Principales
- **Crear Notas**: Permite ingresar un título, una descripción y adjuntar una imagen.
- **Captura de Imágenes**: Integración con la cámara del dispositivo y la galería de fotos.
- **Listado de Notas**: Visualización de todas las notas guardadas con miniaturas.
- **Detalle de Nota**: Vista completa de la información de la nota y la imagen en tamaño completo.
- **Edición**: Posibilidad de modificar el título, descripción o reemplazar la imagen de una nota existente.
- **Eliminación**: Borrado de notas con confirmación de seguridad (compatible con Web y Móvil).


## Requisitos Previos
- Node.js instalado.
- Aplicación **Expo Go** instalada en tu dispositivo móvil (iOS o Android) para pruebas físicas.

## Instalación y Ejecución

1. **Clonar o descargar el proyecto**:
   Asegúrate de estar en la carpeta del proyecto.

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar la aplicación**:
   ```bash
   npx expo start
   ```

4. **Probar la aplicación**:
   - **En wl celular**: Escanea el código QR que aparece en la terminal usando la app Expo Go
   - **En Web**: Presiona la tecla `w` en la terminal para abrir en el navegador.
