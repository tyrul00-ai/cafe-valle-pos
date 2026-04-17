# Protocolo de Recuperación en 15 Minutos (Disaster Recovery)

**Sistema POS "Café Valle" v2.0 - Edición Industrial Gourmet**

Este protocolo ha sido diseñado para mitigar el riesgo del enfoque *Local-First*. Dado que la Laptop principal opera como el "Servidor" de las Comanderas y del KDS, si esta sufre un daño físico catastrófico (derrame de líquidos, pantalla rota, fallo de disco duro), el negocio no debe detenerse por más de 15 minutos.

## Requisitos Previos (Fase Preventiva)
1. **El Respaldo Nube Actido:** Asegúrese de que el archivo `.env` del servidor tenga las credenciales de Supabase correctas. Cada transacción que pasa por la caja fuerte se replica en la nube instantáneamente.
2. **Tablet de Respaldo Configurada (Comandera Maestra):** Se recomienda que una de las Tablets Android funcionales esté preparada con la aplicación **Termux** instalada (Entorno Linux para Android).

## El Protocolo de 3 Pasos (Tiempo estimado: 10 mins)

### Paso 1: Activar el "Faro" (Network Pivot) [Minuto 0-3]
Dado que el internet y router del local siguen funcionando (gracias al Inversor de 72V):
1. La Tablet de Respaldo debe forzarse en las configuraciones de red Wi-Fi para tomar la **IP Estática** que usaba la Laptop (Ej: `192.168.1.100`).
2. Esto hace que inmediatamente las Tablets de Cocina (KDS) y de otros meseros la reconozcan como el nuevo servidor central sin tener que re-configurar cada dispositivo.

### Paso 2: Encender el Servidor Node.js en Termux [Minuto 3-8]
1. Abra la app **Termux** en la Tablet de Respaldo.
2. Navegue al directorio del código (previamente clonado/guardado en el dispositivo) y corra el script de inicio:
   ```bash
   cd /storage/emulated/0/cafe-valle-pos/backend
   node server.js
   ```
3. En este momento, la Tablet es oficialmente el *Hub Local*.

### Paso 3: Sincronización Inicial a la Inversa [Minuto 8-15]
1. Al iniciar con una base de datos SQLite limpia (vacía), el sistema detecta que es una inicialización de rescate.
2. El sistema consumirá la API de **Supabase** y descargará todo el inventario de recetas, el estado actual de ingredientes y todas las transacciones generadas en el transcurso del día, restaurando los números.
3. El administrador abre **Google Chrome** en esa misma Tablet y navega a `http://localhost:5173` para usar la Interfaz del Cajero como Venta Táctil de Emergencia.

> *La operación continúa desde la Tablet Maestra hasta que la Laptop pueda ser reparada o reemplazada.*
