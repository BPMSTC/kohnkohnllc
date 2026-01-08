import pino from 'pino';
import fs from 'fs';
import path from 'path';

// Ensure logs directory exists
const logDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

const logLevel = process.env.LOG_LEVEL || 'info';

export const logger = pino({
    level: logLevel,
    transport: {
        targets: [
            {
                target: 'pino-pretty',
                options: {
                    colorize: true,
                    ignore: 'pid,hostname',
                    translateTime: 'SYS:standard',
                    destination: 1, // stdout
                },
            },
            {
                target: 'pino/file',
                options: {
                    destination: path.join(logDir, 'app.log'),
                    mkdir: true,
                },
            },
        ],
    },
    base: {
        env: process.env.NODE_ENV,
    },
});
