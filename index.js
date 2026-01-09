import { log, readLogs } from './logger.js';

// start bo'liwi
log("APP STARTED");

// 2sec timeout
setTimeout(() => {
  log("FIRST TIMEOUT EVENT");
}, 2000);

// har 1sec da, 3 marta
let count = 0;

const interval = setInterval(() => {
  count++;
  log("INTERVAL TICK");

  if (count >= 3) {
    clearInterval(interval);
  }
}, 1000);

// finish 5-6 sec da hamma logla
setTimeout(() => {
  const allLogs = readLogs();
  console.log("\n=== BARCHA LOGLAR ===\n");
  console.log(allLogs);
}, 6000);
