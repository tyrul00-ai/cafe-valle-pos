const { GoogleGenerativeAI } = require('@google/generative-ai');
const db = require('../db/db');
const getDbSettings = require('../config/settings');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function getMenuContext() {
    // Fetch products that are public and in stock
    const products = db.prepare("SELECT * FROM productos WHERE visibilidad = 'PÚBLICO'").all();
    const inventory = db.prepare("SELECT * FROM ingredientes WHERE stock_actual > stock_alerta").all();

    // In a real scenario, we'd join and build a rich JSON object of the menu vs inventory.
    // For this prototype, we return a serialized structure.
    return {
        menu_disponible: products,
        ingredientes_disponibles: inventory
    };
}

async function processWhatsAppMessage(messageText, customerPhone) {
    const settings = getDbSettings(db);
    const context = getMenuContext();

    const useEmojis = settings.emojis_ia_activos !== false;
    const useRecipeReveal = settings.recipe_reveal_activo !== false;

    // Define the system instructions based on the documentation "Industrial Gourmet Digital"
    let systemPrompt = `
Eres el cajero experto de Café Valle. Tu tono es "Industrial Gourmet Digital": fluido, amable, moderno y humano.
Reglas:
1. Responde de forma muy concisa. No inventes precios ni productos.
2. Si piden algo con alcohol, NO preguntes la edad, eso se valida en la caja física.
3. Si el cliente confirma un pedido, debes estructurar estrictamente tu respuesta así:
   "¡Excelente elección! ${useEmojis ? '🌟' : ''} Confirmo tu pedido para cocina: [Cantidad] [Nombre del producto] de [Ingredientes removibles seleccionados] ([Precio Total]) ${useEmojis ? '🥞' : ''}"
4. Si el cliente pide algo que no está en el menú, discúlpate y ofrece una alternativa.

Actualmente tenemos disponible:
${JSON.stringify(context.menu_disponible, null, 2)}
    `;

    if (useRecipeReveal) {
        systemPrompt += `\nRECIPE REVEAL: Debes listar explícitamente los ingredientes removibles. Ejemplo: "Una orden de Fresas. Se preparan con nuestra crema especial y un toque de lechera. ¿Las prefieres así o sin lechera?".`;
    }

    // Call Gemini 1.5 Flash
    // We use a low temperature to prevent hallucination of prices
    const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        systemInstruction: systemPrompt
    });

    const chat = model.startChat({
        temperature: 0.2, // Instruction: Use 0.2
    });

    try {
        const result = await chat.sendMessage(messageText);
        let responseText = result.response.text();

        // Return structured data for the webhook to send back
        return {
            replyText: responseText,
            // In a real integration, we'd use function calling to actually INSERT the JSON into DB
            action: "REPLY_ONLY"
        };
    } catch (err) {
        console.error("[AI] Error processing with Gemini:", err);
        return {
            replyText: "Tuvimos un problemita técnico y no pude entender tu mensaje. 🥲 ¿Me lo repites, porfa?",
            action: "ERROR"
        };
    }
}

module.exports = {
    processWhatsAppMessage
};
