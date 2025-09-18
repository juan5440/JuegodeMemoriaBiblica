# 🎮 Juego de Memoria Bíblica - Guía de Instalación Local

¡Bienvenido al Juego de Memoria con Personajes Bíblicos! Esta guía te ayudará a ejecutar el juego en tu computadora local.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### 1. Node.js (versión 16 o superior)
- **Windows/Mac**: Descarga desde [nodejs.org](https://nodejs.org/)
- **Linux**: 
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```

### 2. Yarn (Recomendado) o NPM
- **Instalar Yarn** (recomendado):
  ```bash
  npm install -g yarn
  ```
- **O usar NPM** (viene con Node.js)

## 🚀 Instalación y Ejecución

### Paso 1: Verificar instalación
Abre tu terminal/consola y verifica que tienes todo instalado:

```bash
# Verificar Node.js
node --version

# Verificar Yarn
yarn --version

# O verificar NPM
npm --version
```

### Paso 2: Navegar al directorio del proyecto
```bash
# Navega a la carpeta donde descargaste/clonaste el proyecto
cd ruta/al/proyecto/juego-memoria-biblica
```

### Paso 3: Instalar dependencias
```bash
# Con Yarn (recomendado)
yarn install

# O con NPM
npm install
```

### Paso 4: Ejecutar el servidor de desarrollo
```bash
# Con Yarn
yarn dev

# O con NPM
npm run dev
```

### Paso 5: Abrir en el navegador
Después de ejecutar el comando anterior, verás algo como:

```
Local:   http://localhost:5173/
Network: http://192.168.1.xxx:5173/
```

1. **Copia la URL** que aparece (generalmente `http://localhost:5173/`)
2. **Abre tu navegador web** (Chrome, Firefox, Safari, Edge)
3. **Pega la URL** en la barra de direcciones
4. **¡Disfruta del juego!** 🎉

## 🛠️ Comandos Disponibles

```bash
# Iniciar servidor de desarrollo
yarn dev          # o npm run dev

# Construir para producción
yarn build        # o npm run build

# Vista previa de la build de producción
yarn preview      # o npm run preview
```

## 📱 Características del Juego

- ✅ **5 Niveles de dificultad** (3 a 10 pares)
- ✅ **Personajes bíblicos** con emojis representativos
- ✅ **Cartas numeradas** para fácil identificación
- ✅ **Responsive design** (móvil, tablet, escritorio)
- ✅ **Cronómetro** y contador de intentos
- ✅ **Animaciones 3D** fluidas
- ✅ **Interfaz completamente en español**

## 🎯 Cómo Jugar

1. **Selecciona un nivel** en la pantalla de inicio
2. **Haz clic en las cartas** para voltearlas
3. **Encuentra las parejas** de personajes bíblicos iguales
4. **Completa todos los pares** para ganar el nivel
5. **Avanza al siguiente nivel** o repite para mejorar tu tiempo

## 🔧 Solución de Problemas

### Error: "comando no encontrado"
- Asegúrate de tener Node.js instalado correctamente
- Reinicia tu terminal después de instalar Node.js

### Error: "puerto en uso"
- El puerto 5173 puede estar ocupado
- Vite automáticamente usará el siguiente puerto disponible (5174, 5175, etc.)

### El juego no carga
- Verifica que el servidor esté ejecutándose
- Revisa la consola del navegador (F12) para errores
- Asegúrate de estar usando una URL correcta

### Problemas de rendimiento
- Cierra otras pestañas del navegador
- Usa la versión más reciente de tu navegador
- En móviles, cierra otras aplicaciones

## 📂 Estructura del Proyecto

```
juego-memoria-biblica/
├── index.html          # Página principal
├── style.css           # Estilos del juego
├── main.js             # Lógica del juego
├── package.json        # Configuración del proyecto
├── README.md           # Esta guía
└── .gitignore          # Archivos ignorados por Git
```

## 🆘 Soporte

Si tienes problemas:

1. **Revisa esta guía** nuevamente
2. **Verifica los requisitos** previos
3. **Revisa la consola** del navegador para errores
4. **Reinicia el servidor** (Ctrl+C y luego `yarn dev`)

## 🎊 ¡Listo para jugar!

Una vez que sigas estos pasos, tendrás el juego corriendo localmente en tu computadora. ¡Disfruta aprendiendo sobre los personajes bíblicos mientras ejercitas tu memoria!

---

**¿Te gustó el juego?** ¡Compártelo con tus amigos y familia! 🙏
