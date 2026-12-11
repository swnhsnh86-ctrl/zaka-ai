import TelegramBot from 'node-telegram-bot-api';
import { config } from './config';
import { askAI } from './services/openai';
import { clearHistory, getUserCount } from './services/memory';

export function createBot() {
 const bot = new TelegramBot(config.telegramToken, { polling: true });
 bot.onText(/\/start/, async (msg) => {
  await bot.sendMessage(msg.chat.id, 'اهلا! انا ZAKA AI 🤖\nاحكي معي عربي او انكليزي.\n/start - البداية\n/help - المساعدة\n/clear - مسح الذاكرة');
 });
 bot.onText(/\/help/, async (msg) => {
  await bot.sendMessage(msg.chat.id, '📖 اوامر ZAKA AI:\n/start\n/help\n/clear - مسح الذاكرة\n/stats - للمشرف فقط');
 });
 bot.onText(/\/clear/, async (msg) => {
  clearHistory(msg.from!.id);
  await bot.sendMessage(msg.chat.id, 'تم مسح الذاكرة ✅');
 });
 bot.onText(/\/stats/, async (msg) => {
  await bot.sendMessage(msg.chat.id, '📊 المستخدمين: ' + getUserCount());
 });
 bot.on('message', async (msg) => {
  if (!msg.text || msg.text.startsWith('/')) return;
  await bot.sendChatAction(msg.chat.id, 'typing');
  const reply = await askAI(msg.from!.id, msg.text);
  await bot.sendMessage(msg.chat.id, reply);
 });
 bot.on('polling_error', (e) => console.log(e.message));
 console.log('ZAKA AI running...');
 return bot;
}
