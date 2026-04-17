const { createClient } = require('@supabase/supabase-js');
const db = require('../db/db');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
let supabase = null;

if (supabaseUrl && supabaseKey) {
    supabase = createClient(supabaseUrl, supabaseKey);
} else {
    console.warn("Supabase credentials not found. Sync service disabled.");
}

async function syncPendingTransactions() {
    if (!supabase) return;

    try {
        // Fetch all pending transactions
        const pending = db.prepare("SELECT * FROM transacciones WHERE status_sincronizacion = 'PENDIENTE'").all();
        if (pending.length === 0) return;

        console.log(`[Sync] Attempting to sync ${pending.length} transactions...`);

        // Get details
        for (let tx of pending) {
            const details = db.prepare("SELECT * FROM transacciones_detalle WHERE transaccion_id = ?").all(tx.id);

            // Insert into Supabase (Need to ensure tables match on Supabase side)
            const { data, error } = await supabase
                .from('transacciones')
                .upsert(tx);

            if (error) {
                console.error(`[Sync] Error syncing tx ${tx.id}:`, error);
                continue;
            }

            if (details.length > 0) {
                const { error: detailError } = await supabase
                    .from('transacciones_detalle')
                    .upsert(details);
                if (detailError) {
                    console.error(`[Sync] Error syncing details for tx ${tx.id}:`, detailError);
                    continue;
                }
            }

            // Mark as synced locally
            db.prepare("UPDATE transacciones SET status_sincronizacion = 'OK' WHERE id = ?").run(tx.id);
            console.log(`[Sync] Successfully synced tx ${tx.id}`);
        }
    } catch (err) {
        console.error("[Sync] General error during sync:", err);
    }
}

async function syncPreventasFromCloud() {
    if (!supabase) return;

    try {
        // Fetch transactions made while the laptop was offline (Cloud-Bridge Preventa)
        const { data: preventas, error } = await supabase
            .from('transacciones')
            .select('*')
            .eq('status_sincronizacion', 'PENDIENTE_APERTURA');

        if (error) {
            console.error(`[Sync-Preventa] Error fetching preventas:`, error);
            return;
        }

        if (preventas && preventas.length > 0) {
            console.log(`[Sync-Preventa] 🎉 Found ${preventas.length} preventas from off-hours! Processing...`);

            const insertTx = db.prepare(`
                INSERT OR REPLACE INTO transacciones 
                (id, fecha, total, status_sincronizacion, tipo_servicio, metodo_pago, estado_pago, cliente_telefono) 
                VALUES (?, ?, ?, 'OK', ?, ?, ?, ?)
            `);

            db.transaction(() => {
                for (let px of preventas) {
                    insertTx.run(
                        px.id, 
                        px.fecha || new Date().toISOString(), 
                        px.total, 
                        px.tipo_servicio || 'DOMICILIO',
                        px.metodo_pago || 'EFECTIVO',
                        px.estado_pago || 'PENDIENTE',
                        px.cliente_telefono
                    );

                    // Fetch details from Supabase if they exist (Mock logic for this demonstration)
                    console.log(`[Sync-Preventa] Inserted Preventa ${px.id} into local DB! Ready for KDS.`);
                }
            })();

            // Mark as 'OK' in Supabase so we don't fetch them again
            const ids = preventas.map(p => p.id);
            await supabase
                .from('transacciones')
                .update({ status_sincronizacion: 'OK' })
                .in('id', ids);

            console.log(`[Sync-Preventa] Marked cloud preventas as synced.`);
        }
    } catch (err) {
         console.error("[Sync-Preventa] General error:", err);
    }
}

// Polling function
function startSyncService(intervalMs = 5 * 60 * 1000) {
    console.log(`[Sync] Service started, interval: ${intervalMs}ms`);
    setInterval(async () => {
        await syncPreventasFromCloud();
        await syncPendingTransactions();
    }, intervalMs);
    
    // Run immediately on boot
    syncPreventasFromCloud().then(syncPendingTransactions);
}

module.exports = {
    startSyncService,
    syncPendingTransactions
};
