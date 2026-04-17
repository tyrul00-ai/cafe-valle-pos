const { config } = require('dotenv');
config(); // Make sure to load the latest vars

// Function to fetch settings from DB or .env
function getDbSettings(db) {
    const rows = db.prepare("SELECT clave, valor FROM configuracion").all();
    const dbConfig = {};
    for (let row of rows) {
        // Map boolean strings
        if (row.valor === 'true') dbConfig[row.clave] = true;
        else if (row.valor === 'false') dbConfig[row.clave] = false;
        else dbConfig[row.clave] = row.valor;
    }
    return dbConfig;
}

module.exports = getDbSettings;
