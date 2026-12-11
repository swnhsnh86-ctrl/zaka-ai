export type Msg = { role: string; content: string };
const memory = new Map<number, Msg[]>();
export function getHistory(id: number): Msg[] {
 if (!memory.has(id)) memory.set(id, []);
 return memory.get(id)!;
}
export function addMsg(id: number, m: Msg) {
 const h = getHistory(id);
 h.push(m);
 if (h.length > 20) h.splice(0, h.length - 20);
}
export function clearHistory(id: number) {
 memory.set(id, []);
}
export function getUserCount() { return memory.size; }
