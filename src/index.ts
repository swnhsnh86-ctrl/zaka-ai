import { createBot } from './bot';
process.on('uncaughtException', (e) => console.log(e));
process.on('unhandledRejection', (e) => console.log(e));
createBot();
