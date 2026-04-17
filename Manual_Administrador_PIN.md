# Manual de Usuario: Panel de Administración (PIN Protected)

**Sistema POS "Café Valle" v2.0 - Edición Industrial Gourmet**

Este manual describe el uso del Panel de Control Gerencial, una zona protegida diseñada para configurar parámetros clave del negocio sin necesidad de tocar código fuente.

## 1. Acceso al Panel
1. En la aplicación principal, seleccione la opción "Configuración" (icono de engranaje).
2. El sistema solicitará un **PIN de Administrador de 4 dígitos** por seguridad.
3. Ingrese el PIN (por defecto en el prototipo es `1234`). Su visión quedará oculta al cajero/cliente.

## 2. Gestión de Claves de API (Integraciones)
Esta sección ("Claves de API") conecta su Terminal física con los súper poderes de la IA y la Nube.
- **Supabase (URL y Anon Key):** Son los identificadores de su base de datos en la nube. Permite que las ventas offline se sincronicen cuando vuelva el internet.
- **Gemini 1.5 Flash API Key:** El cerebro detrás del Chatbot de WhatsApp. 
- **Google Maps Geocoding API:** Da vida al Módulo de Logística permitiendo convertir ubicaciones de WhatsApp a coordenadas de reparto.
- **Cloudinary Cloud Name:** Almacena y comprime las fotos de fachadas para no gastar los datos de sus repartidores.

> **Importante:** Cualquier cambio aquí y pulsar "Guardar Cambios" actualizará la configuración de toda la red de terminales y reiniciará la conexión a la capa de servicios.

## 3. Toggle de Funciones (Feature Flags)
Estos botones apagan y encienden módulos del sistema instantáneamente.

### 💡 Recipe Reveal (IA y Kiosco)
- **Activado (Verde):** La IA de WhatsApp y el Kiosco desglosan implícitamente los ingredientes de una receta para forzar al cliente a confirmar (ej. *"Se prepara con lechera, ¿la prefieres así?"*). Reduce reclamos por "asunciones" del cliente.
- **Desactivado (Gris):** Confirmación rápida estándar.

### 🤖 Emojis en Respuestas IA
- **Activado (Verde):** Gemini usará Emojis acordes a la marca (🌟, 🥞, 🥲) buscando generar empatía y un tono "Industrial Gourmet Digital" amigable.
- **Desactivado (Gris):** Textos puramente planios y seriados.

### 🎟️ Puntos Valle (Fidelidad)
- **Activado (Verde):** Habilita el CRM y el procesamiento silencioso de puntos por número de teléfono ($10 Mxn = 1 Punto).
- **Desactivado (Gris):** Apaga el programa temporalmente (ej. por promociones no acumulables).

### 🙈 Corte Ciego Mandatorio
- **Activado (Naranja):** En el corte de caja, el sistema **ocultará** al cajero cuánto dinero físico debe haber. El empleado solo captura el dinero contado, y el reporte de diferencias (faltante/sobrante) se enviará por correo silencioso a la Gerencia. Previene el robo estilo "jineteo".
- **Desactivado (Gris):** Entrenamiento. Muestra al cajero cuánto le hace falta cuadrar.

---
*Café Valle POS - Software Híbrido Resiliente.*
