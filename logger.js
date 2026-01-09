import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// logs.txt yo'li
const logFilePath = path.join(__dirname, 'logs.txt');

// Log func
export function log(message) {
  const timestamp = new Date().toISOString();
  const line = `${timestamp} - ${message}\n`;

  try {
    fs.appendFileSync(logFilePath, line, 'utf8');
  } catch (err) {
    console.error("Faylga yozishda xatolik:", err.message);
  }
}

// LOGS.TXT ni o‘qish func
export function readLogs() {
  try {
    const data = fs.readFileSync(logFilePath, 'utf8');
    return data;
  } catch (err) {
    console.error("Log faylini o‘qib bo‘lmadi:", err.message);
    return "";
  }
}
