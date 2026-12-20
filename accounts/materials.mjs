export const materials = {
  files: ['Файлы в Python', '#/train/files'],
  powers: ['Степени двойки', '#/train/powers'],
  turtle: ['Черепашка', '#/train/turtle'],
  logic: ['Логические элементы', '#/train/logic'],
  python: ['Практикум Python', '#/python/stepik'],
  sound: ['Звук и каналы связи', '#/ege/sound'],
  robot: ['Робот и монеты', '#/ege/robot'],
  recursion: ['Рекурсия', '#/ege/recursion']
};
export async function fingerprint(login) {
  const bytes = new TextEncoder().encode('sborka:v1:' + login.trim().toUpperCase());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
}
