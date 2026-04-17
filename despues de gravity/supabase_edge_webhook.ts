/**
 * ARCHIVO: supabase/functions/whatsapp-webhook/index.ts
 * PROPÓSITO: Este es el código para la Supabase Edge Function que actuará como el "Cloud-Bridge".
 * Recibe mensajes de WhatsApp, verifica si Café Valle está abierto/cerrado, usa Gemini para responder 
 * (ofreciendo Preventa si está cerrado), y guarda la transacción PENDIENTE_APERTURA en Supabase.
 * 
 * INSTRUCCIONES DE DESPLIEGUE:
 * 1. Instalar Supabase CLI: `npm install -g supabase`
 * 2. Iniciar sesión: `supabase login`
 * 3. Crear función si no existe: `supabase functions new whatsapp-webhook`
 * 4. Pega este código en `supabase/functions/whatsapp-webhook/index.ts`
 * 5. Desplegar: `supabase functions deploy whatsapp-webhook --no-verify-jwt`
 * 6. Configurar secretos en Supabase Dashboard: GEMINI_API_KEY, WHATSAPP_VERIFY_TOKEN, WHATSAPP_ACCESS_TOKEN
 */

import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { GoogleGenerativeAI } from "https://esm.sh/@google/generative-ai@0.2.1";

serve(async (req: Request) => {
    // 1. Manejo de Verificación del Webhook de WhatsApp (GET request)
    if (req.method === 'GET') {
        const url = new URL(req.url);
        const mode = url.searchParams.get('hub.mode');
        const token = url.searchParams.get('hub.verify_token');
        const challenge = url.searchParams.get('hub.challenge');

        if (mode === 'subscribe' && token === Deno.env.get('WHATSAPP_VERIFY_TOKEN')) {
            console.log("Webhook verificado exitosamente");
            return new Response(challenge, { status: 200 });
        }
        return new Response("Prohibido", { status: 403 });
    }

    // 2. Recepción de Mensajes (POST request)
    if (req.method === 'POST') {
        try {
            const body = await req.json();

            // Validar que sea un mensaje de texto entrante de WhatsApp
            if (body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]) {
                const messageObj = body.entry[0].changes[0].value.messages[0];
                const senderPhone = messageObj.from;
                const messageText = messageObj.text?.body;

                if (!messageText) return new Response("OK", { status: 200 }); // Ignorar imágenes/audios por ahora

                console.log(`Mensaje recibido de ${senderPhone}: ${messageText}`);

                // --- INICIO LÓGICA CLOUD-BRIDGE ---
                
                // Inicializar Supabase Client (usando variables de Deno)
                const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
                const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';
                const supabase = createClient(supabaseUrl, supabaseKey);

                // A. Consultar Horarios y Festivos de manera paralela
                const [fechaRes, aperturaRes, cierreRes] = await Promise.all([
                    supabase.from('dias_festivos').select('*').eq('fecha', new Date().toISOString().split('T')[0]),
                    supabase.from('configuracion').select('valor').eq('clave', 'horario_apertura').single(),
                    supabase.from('configuracion').select('valor').eq('clave', 'horario_cierre').single(),
                ]);

                // B. Lógica de Abierto/Cerrado usando zona horaria de México
                const mXTime = new Date(new Date().toLocaleString("en-US", {timeZone: "America/Mexico_City"}));
                const currentHour = mXTime.getHours();
                const currentMinute = mXTime.getMinutes();
                const currentTimeNum = currentHour + (currentMinute / 60);

                const openTimeStr = aperturaRes.data?.valor || "16:30";
                const closeTimeStr = cierreRes.data?.valor || "23:00";
                
                const parseTime = (t: string) => { const [h,m] = t.split(':'); return parseInt(h) + (parseInt(m)/60); };
                const openTimeNum = parseTime(openTimeStr);
                const closeTimeNum = parseTime(closeTimeStr);

                const isHoliday = fechaRes.data && fechaRes.data.length > 0;
                let isStoreOpen = false;

                if (!isHoliday) {
                    if (closeTimeNum < openTimeNum) {
                        // Cruza la medianoche (ej. 16:00 a 02:00)
                        isStoreOpen = currentTimeNum >= openTimeNum || currentTimeNum <= closeTimeNum;
                    } else {
                        // Horario normal en el mismo día (ej. 10:00 a 22:00)
                        isStoreOpen = currentTimeNum >= openTimeNum && currentTimeNum <= closeTimeNum;
                    }
                }

                // C. Configurar el Prompt de Gemini (Industrial Gourmet Focus)
                let basePrompt = `
Eres el cajero virtual de Café Valle. Tu tono es "Industrial Gourmet Digital": fluido, amable, moderno y humano.
Reglas Inquebrantables:
1. Responde de forma concisa. No inventes precios.
2. RECIPE REVEAL: Si piden comida/bebida, DEBES mencionar los ingredientes principales e implícitos y preguntar si los prefieren así o si quitan algo (ej. "¿Prefieres las fresas con o sin lechera?").
3. MIRRORING: Al confirmar un pedido, repite exactamente lo ordenado, incluyendo modificadores, cantidades y el Precio Total.
`;

                if (!isStoreOpen) {
                    basePrompt += `
ESTADO ACTUAL: EL LOCAL ESTÁ CERRADO ahora mismo. Abrimos a las ${openTimeStr}.
INSTRUCCIÓN VITAL: Informa al cliente que están cerrados, PERO ofrécele la opción de "PREVENTA". 
Dile que puedes tomar su orden ahora mismo y dejarla confirmada para que sea la primerita en salir a las ${openTimeStr}.
Asegúrate de confirmar la orden completa usando MIRRORING antes de decir que la preventa está agendada.
`;
                } else {
                    basePrompt += `\nESTADO ACTUAL: EL LOCAL ESTÁ ABIERTO. Toma su orden normalmente.`;
                }

                // (NOTA: En producción se debe hacer fetch a 'productos' e 'ingredientes' aquí para el menú)
                basePrompt += `\nMenú Disponible (Simulado para webhook): Frappes a $65, Fresas con Crema a $55, Crepas a $70.`;

                // D. Enviar a Gemini 1.5 Flash
                const genAI = new GoogleGenerativeAI(Deno.env.get('GEMINI_API_KEY') || '');
                const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash", systemInstruction: basePrompt });
                const chat = model.startChat({ temperature: 0.2 });
                
                const result = await chat.sendMessage(messageText);
                const aiResponseText = result.response.text();

                // E. Responder al cliente de WhatsApp
                // En Producción aquí se usaría el Access Token para responder: fetch('https://graph.facebook.com/v17.0/.../messages')
                console.log(`[Cloud-Bridge] Respuesta AI: ${aiResponseText}`);

                // F. Simular "Detección de Confirmación" y Guardar en Nube si es Preventa
                // En un flujo real, Gemini devolvería un JSON estructurado (Function Calling) si el cliente confirma.
                // Aquí simulamos que si el bot detecta una confirmación durante cierre, se guarda en Supabase.
                const userConfirmed = aiResponseText.toLowerCase().includes("confirmo tu pedido") || aiResponseText.includes("preventa agendada");
                
                if (userConfirmed && !isStoreOpen) {
                    console.log(`[Cloud-Bridge] Guardando PREVENTA en Supabase...`);
                    const { error } = await supabase.from('transacciones').insert({
                        id: crypto.randomUUID(), // UUID v4
                        cliente_telefono: senderPhone,
                        tipo_servicio: 'DOMICILIO', // Asumido para Whatsapp por defecto
                        total: 0, // En la realidad vendría del JSON de Gemini
                        estado_pago: 'PENDIENTE',
                        status_sincronizacion: 'PENDIENTE_APERTURA' // <-- CLAVE PARA SYNC LOCAL
                    });
                    if (error) console.error("Error guardando preventa:", error);
                }

                return new Response("OK", { status: 200 });
            }

            return new Response("OK", { status: 200 });
        } catch (error) {
            console.error("Error en Webhook:", error);
            return new Response("Error Interno", { status: 500 });
        }
    }

    return new Response("Método no permitido", { status: 405 });
});
