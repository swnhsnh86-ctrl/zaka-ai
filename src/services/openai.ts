import OpenAI from 'openai';
import { config } from '../config';
import { getHistory, addMsg } from './memory';

const openai = new OpenAI({ apiKey: config.openaiKey });

const PROMPT = 'You are ZAKA AI. If user speaks Arabic reply in Arabic, if English reply in English. Be friendly and concise.';

export async function askAI(id: number, text: string) {
 try {
  const h = getHistory(id);
  addMsg(id, { role: 'user', content: text });
  const res = await openai.chat.completions.create({
   model: 'gpt-4o-mini',
   messages: [{ role: 'system', content: PROMPT }, ...h] as any,
   max_tokens: 1000,
  });
  const reply = res.choices[0]?.message?.content || 'عذرا، جرب بعد شوي.';
  addMsg(id, { role: 'assistant', content: reply });
  return reply;
 } catch (e) {
  console.log(e);
  return 'صار خطأ بالاتصال، جرب بعد شوي 🙏';
 }
    }
