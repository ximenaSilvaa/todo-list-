# todo-mobile

Aplicación móvil de listas de tareas hecha con Expo y React Native. Permite registrarse, iniciar sesión, crear listas y administrar las tareas de cada una (con prioridad, fecha de vencimiento y marcado de completado). La autenticación se maneja con Firebase y los datos se guardan en un backend propio en Quarkus.

## Descripción del proyecto

La app organiza tus pendientes en listas. Cada lista muestra su avance según las tareas completadas y cada tarea puede tener título, descripción, fecha de entrega y prioridad (baja, media o alta). Las pantallas principales son el tablero con tus listas, la búsqueda, el detalle de cada lista, el perfil y los flujos de registro e inicio de sesión.

El usuario se autentica contra Firebase para obtener un token, y ese token viaja en cada petición al backend, que es quien guarda y devuelve la información real de listas y tareas.

## Tecnologías utilizadas

- Expo SDK 55 y React Native 0.83
- React 19 y TypeScript
- Expo Router para la navegación basada en archivos
- Firebase Authentication para el manejo de sesión
- Axios para el consumo de la API
- React Context para el estado de autenticación
- NativeWind y Gluestack UI para los estilos
- React Native Reanimated y Gesture Handler para las animaciones e interacciones
- Storybook (versión on-device) para los componentes del kit de UI

## Instrucciones de instalación

Necesitas tener instalado Node.js (versión 20 o superior) y Yarn. Para probar en dispositivo, instala la app Expo Go en tu teléfono.

1. Clona el repositorio y entra a la carpeta del proyecto.

   ```bash
   git clone <url-del-repositorio>
   cd todo-mobile
   ```

2. Instala las dependencias. Este proyecto usa Yarn como único gestor de paquetes, así que no lo mezcles con npm.

   ```bash
   yarn install
   ```

3. Crea tu archivo de variables de entorno copiando el ejemplo incluido en el repositorio. Ya viene con los valores reales del proyecto, así que no necesitas configurar nada más:

   ```bash
   cp .env.example .env
   ```

## Variables de entorno necesarias

El proyecto incluye un archivo `.env.example` con los valores reales listos para usar. Solo copia ese archivo a `.env` (paso anterior) y la app funciona sin más configuración. Todas las variables llevan el prefijo `EXPO_PUBLIC_` para que Expo las exponga al cliente.

```bash
# Firebase (Authentication). La apiKey es una clave pública de cliente: es seguro exponerla.
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyDxpsb7o4TNGRo1ZV9Tsr3CO_DXbavr31I
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=todo-b05f0.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=todo-b05f0
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=todo-b05f0.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=621778658524
EXPO_PUBLIC_FIREBASE_APP_ID=1:621778658524:web:185e6e425c58b33f308019

# Backend (Quarkus). Si se omite, la app cae por defecto a esta misma URL.
EXPO_PUBLIC_BACKEND_URL=https://todo-app-3777108061.us-central1.run.app
```

Las variables de Firebase corresponden al proyecto `todo-b05f0` en la consola de Firebase. La variable `EXPO_PUBLIC_BACKEND_URL` apunta al backend ya desplegado; si no la defines, la app usa esa misma URL por defecto.

## Cómo ejecutar el proyecto

Levanta el servidor de desarrollo de Expo:

```bash
yarn start
```

En la salida de la terminal vas a encontrar las opciones para abrir la app. Puedes escanear el código QR con Expo Go en tu teléfono o usar alguno de los siguientes comandos directos:

```bash
yarn android   # abre en emulador o dispositivo Android
yarn ios       # abre en simulador de iOS
yarn web       # abre en el navegador
```

Para revisar el código con el linter:

```bash
yarn lint
```

## Links desplegados

- Backend (Quarkus): https://todo-app-3777108061.us-central1.run.app

La app móvil se distribuye a través de Expo Go en desarrollo y todavía no cuenta con un build publicado en las tiendas.

## Usuarios de prueba

Usuario: xime@test.com
Contraseña: 123456

Para entrar tienes que registrar uno desde la pantalla de Sign Up de la app, que crea la cuenta tanto en Firebase como en la base de datos del backend. Es importante registrarse desde ahí y no solo en Firebase, porque el backend rechaza con un 401 a cualquier usuario que no exista en su base de datos.
