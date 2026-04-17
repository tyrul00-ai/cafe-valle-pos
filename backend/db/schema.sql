-- Core SQLite Schema for Cafe Valle
-- Note: This is a synchronous local replica of the Supabase schema.

CREATE TABLE IF NOT EXISTS configuracion (
    clave TEXT PRIMARY KEY,
    valor TEXT,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS clientes_crm (
    telefono TEXT PRIMARY KEY,
    nombre TEXT,
    direccion TEXT,
    gps_lat REAL,
    gps_lon REAL,
    url_foto_fachada TEXT,
    saldo_puntos INTEGER DEFAULT 0,
    instrucciones_entrega TEXT
);

CREATE TABLE IF NOT EXISTS categorias (
    id TEXT PRIMARY KEY, /* UUID */
    nombre TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS productos (
    id TEXT PRIMARY KEY, /* UUID */
    nombre TEXT NOT NULL,
    precio_base REAL NOT NULL,
    categoria_id TEXT REFERENCES categorias(id),
    visibilidad TEXT DEFAULT 'PÚBLICO', /* PÚBLICO, SOLO_CAJA, OCULTO */
    reglas_modificadores_json TEXT
);

CREATE TABLE IF NOT EXISTS ingredientes (
    id TEXT PRIMARY KEY, /* UUID */
    nombre_insumo TEXT NOT NULL,
    unidad_medida TEXT NOT NULL,
    stock_actual REAL DEFAULT 0,
    stock_alerta REAL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS ingredientes_producto (
    id TEXT PRIMARY KEY, /* UUID */
    producto_id TEXT REFERENCES productos(id),
    ingrediente_id TEXT REFERENCES ingredientes(id),
    cantidad REAL,
    is_removable BOOLEAN DEFAULT TRUE,
    is_printable BOOLEAN DEFAULT FALSE,
    is_allergen BOOLEAN DEFAULT FALSE,
    is_default BOOLEAN DEFAULT TRUE,
    grupo_seleccion TEXT DEFAULT NULL, /* Ej: "Tipo de Leche" */
    costo_sustitucion REAL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS transacciones (
    id TEXT PRIMARY KEY, /* UUID */
    fecha TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    total REAL,
    status_sincronizacion TEXT DEFAULT 'PENDIENTE', /* PENDIENTE, OK */
    tipo_servicio TEXT, /* MESA, DOMICILIO, LLEVAR, KIOSCO */
    metodo_pago TEXT, /* EFECTIVO, TARJETA, TRANSFERENCIA, VALE_EMPLEADO */
    estado_pago TEXT DEFAULT 'PENDIENTE',
    cliente_telefono TEXT REFERENCES clientes_crm(telefono),
    mesa_id TEXT,
    propina_tarjeta REAL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS transacciones_detalle (
    id TEXT PRIMARY KEY, /* UUID */
    transaccion_id TEXT REFERENCES transacciones(id),
    producto_id TEXT REFERENCES productos(id),
    cantidad INTEGER,
    precio_unitario REAL,
    subtotal REAL,
    modificadores_extra_json TEXT, /* Array de ingredientes_producto_id removidos o agregados */
    estado_preparacion TEXT DEFAULT 'PENDIENTE', /* PENDIENTE, LISTO, ENTREGADO */
    empleado_preparo_id TEXT,
    preparado_en TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS mesas_billar (
    id TEXT PRIMARY KEY, /* UUID */
    nombre TEXT,
    tarifa_hora REAL,
    estado TEXT DEFAULT 'LIBRE', /* LIBRE, OCUPADA */
    inicio_tiempo TIMESTAMP WITH TIME ZONE,
    minutos_prepago INTEGER
);

CREATE TABLE IF NOT EXISTS log_auditoria (
    id TEXT PRIMARY KEY, /* UUID */
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    usuario_id TEXT,
    accion TEXT NOT NULL,
    detalle_json TEXT,
    status_sincronizacion TEXT DEFAULT 'PENDIENTE'
);

CREATE TABLE IF NOT EXISTS dias_festivos (
    fecha TEXT PRIMARY KEY, /* Format: YYYY-MM-DD */
    descripcion TEXT
);

-- Default Settings
INSERT INTO configuracion (clave, valor) VALUES ('recipe_reveal_activo', 'true') ON CONFLICT (clave) DO NOTHING;
INSERT INTO configuracion (clave, valor) VALUES ('emojis_ia_activos', 'true') ON CONFLICT (clave) DO NOTHING;
INSERT INTO configuracion (clave, valor) VALUES ('modo_corte_caja', 'ABIERTO') ON CONFLICT (clave) DO NOTHING;
INSERT INTO configuracion (clave, valor) VALUES ('costo_reparto_base', '10.0') ON CONFLICT (clave) DO NOTHING;
INSERT INTO configuracion (clave, valor) VALUES ('horario_apertura', '16:30') ON CONFLICT (clave) DO NOTHING;
INSERT INTO configuracion (clave, valor) VALUES ('horario_cierre', '23:00') ON CONFLICT (clave) DO NOTHING;
