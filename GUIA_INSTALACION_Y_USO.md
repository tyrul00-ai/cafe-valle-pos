# 📖 Guía de Instalación y Uso de "Café Valle POS"
**Para usuarios sin experiencia previa**

¡Bienvenido al sistema de Punto de Venta (POS) de Café Valle! Este documento es tu manual principal. Está escrito de forma sencilla para que cualquier persona pueda instalar, entender y mudar este programa sin complicaciones.

---

## 1. ¿Qué archivos existen y qué hace cada uno?
Tu sistema de Café Valle está compuesto por un grupo de carpetas y archivos. Es muy importante **NO borrar ni mover** ninguno de estos componentes de su carpeta principal, o el programa dejará de funcionar.

### 🗂️ Carpetas Principales:
- **`backend` (El "Cerebro")**: Esta carpeta maneja toda la lógica invisible. Aquí se procesan las ventas, los cálculos y se guarda tu base de datos local (`cafe_valle.db`). Es como el motor de un coche.
- **`frontend` (La "Cara")**: Esta carpeta contiene todo lo visual ("la interfaz de usuario"). Las pantallas negras táctiles, los botones, el sistema de cocina (KDS) y los colores están aquí. Es como el tablero de tu coche.

### 📄 Archivos Importantes:
- **`start_windows.bat`**: ¡El archivo más importante para el uso diario! Es el botón de encendido. Si tienes Windows, basta con darle doble clic para que el "Cerebro" y la "Cara" se conecten y el programa aparezca en tu pantalla.
- **`Manual_Administrador_PIN.md`** y **`Protocolo_Recuperacion_15Min.md`**: Textos de ayuda que el creador dejó para ayudarte a recuperar tu cuenta o modificar configuraciones especiales.

**¿Por qué deben permanecer en el equipo?**
Piensa en el sistema como un restaurante: el `frontend` es el salón con los meseros (donde pides), y el `backend` es la cocina (donde se preparan las cosas y se guardan los ingredientes). ¡Uno no funciona sin el otro! Toda la carpeta principal debe estar guardada en tu computadora de forma segura. No debes borrar estas subcarpetas ya que son interdependientes.

---

## 2. Instalación desde Cero (Primera vez)

Si te compraste una computadora nueva (con Windows) y quieres instalar el programa por primera vez, sigue estos pasos:

### Paso A: Instalar los "Cimientos"
El sistema necesita un programa base llamado **Node.js** para entender su lenguaje:
1. Ve a tu navegador (Chrome o Edge) y entra a [nodejs.org](https://nodejs.org/).
2. Descarga el botón verde grande que dice **"LTS"** (Recomendado para la mayoría de todos).
3. Abre lo que descargaste y dale "Siguiente" a todo hasta finalizar la instalación.

### Paso B: Acomodar el Sistema
1. Toma toda la carpeta del sistema y cópiala en un lugar que no vayas a borrar accidentalmente, como tus `Documentos` o el disco duro `C:\`.

### Paso C: Preparar el Sistema (Mantenimiento inicial)
Generalmente, la computadora necesita descargar pequeños archivos de internet la primera vez para funcionar bien:
1. Asegúrate de tener conexión a internet.
2. Abre tu carpeta principal del sistema.
3. Da doble clic en el archivo **`start_windows.bat`**. 
4. La primera vez que lo abras, este archivo intentará instalar las dependencias técnicas automáticamente. Puede tardar varios minutos descargando paquetes.

---

## 3. ¿Cómo encender y usar el programa en el día a día?

1. Ve a donde guardaste la carpeta principal del sistema.
2. Da **doble clic en el archivo llamado `start_windows.bat`**.
3. Aparecerán unas ventanas negras de texto en tu pantalla. **¡No las cierres!** Estas ventanas son el programa ejecutándose de fondo. Si las cierras, apagas la caja registradora impidiendo ventas nuevas.
4. Espera unos segundos. Automáticamente, se abrirá la pantalla interactiva (Digital Gourmet) de Café Valle, ya sea en el navegador o en una ventana de aplicación, y el programa estará listo para cobrar.

---

## 4. Cómo Migrar (Pasar) el sistema a otra computadora

¿Falla tu computadora actual y necesitas mover tu punto de venta a una laptop de emergencia?

El sistema de Café Valle está diseñado para estar conectado en la Nube (Supabase), por lo que tus ventas históricas están sincronizadas y a salvo en internet. Sin embargo, para trasladar el sistema y no perder lo vendido el mismo día (en caso de falta de internet), haz lo siguiente:

1. **Guarda el archivo maestro:** Conecta una memoria USB en la computadora vieja.
2. Copia la carpeta **completa** principal del sistema a tu memoria USB.
3. (Opcional pero recomendado para verificar): Confirma que dentro de la carpeta copiada, en la ruta `backend/db/` exista un archivo llamado **`cafe_valle.db`**. Ese archivo es oro, son tus ventas, empleados y configuraciones locales.
4. **Pasa todo a la máquina nueva:** Conecta la USB en la computadora nueva y pega la carpeta en `Documentos`.
5. **Instala:** Sigue el **"Paso A (Instalar Node.js)"** de la *Sección 2* en la computadora nueva.
6. **Enciende:** Da doble clic en `start_windows.bat` en la nueva computadora, asegurándote de tener internet la primera vez. ¡Listo! Todo continuará exactamente donde lo dejaste.

---
**¡Con esta guía ya sabes lo esencial para ser el administrador maestro de tu sistema!**
