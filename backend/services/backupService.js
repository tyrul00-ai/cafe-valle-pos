const cron = require('node-cron');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Configure transport
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.BACKUP_EMAIL_USER,    // The gmail sending the backup
        pass: process.env.BACKUP_EMAIL_PASS     // App Password for gmail
    }
});

function sendBackupEmail() {
    const dbPath = path.resolve(__dirname, '../db/cafe_valle.db');

    if (!fs.existsSync(dbPath)) {
        console.error("[Backup] Database file not found at", dbPath);
        return;
    }

    const mailOptions = {
        from: process.env.BACKUP_EMAIL_USER,
        to: process.env.ADMIN_EMAIL, // The admin receiving the backup
        subject: `Respaldo Diario Café Valle - ${new Date().toLocaleDateString()}`,
        text: 'Adjunto se encuentra el respaldo diario de la base de datos local (SQLite). El sistema continuó operando de forma normal.',
        attachments: [
            {
                filename: `cafe_valle_backup_${new Date().toISOString().split('T')[0]}.db`,
                path: dbPath
            }
        ]
    };

    transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
            console.error('[Backup] Failed to send backup email:', error);
            // Non-blocking requirement: If this fails, nothing else crashes.
        } else {
            console.log('[Backup] Backup Email sent: ' + info.response);
        }
    });
}

function startBackupSchedule() {
    // Schedule for 11:59 PM every day
    console.log("[Backup] Service scheduled for 23:59 daily.");
    cron.schedule('59 23 * * *', () => {
        console.log('[Backup] Running daily backup task at 11:59 PM...');
        sendBackupEmail();
    });
}

module.exports = {
    startBackupSchedule,
    sendBackupEmail
};
