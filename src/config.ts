import dotenv from 'dotenv';
dotenv.config();

export const config = {
  telegramToken: process.env.TELEGRAM_BOT_TOKEN || '',
  openaiKey: process.env.OPENAI_API_KEY || '',
  adminIds: (process.env.ADMIN_IDS || '').split(',').filter(Boolean).map(Number),
};
