export const materials = {
  circuits: ['Конструктор логических схем', '#/train/circuits'],
  files: ['Файлы в Python', '#/class/11/lessons/files'],
  powers: ['Степени двойки', '#/train/powers'],
  turtle: ['Черепаха', '#/train/turtle'],
  logic: ['Логические элементы', '#/train/logic'],
  python: ['Практикум Python', '#/python/stepik'],
  sound: ['Звук и каналы связи', '#/ege/sound'],
  robot: ['Робот и монеты', '#/ege/robot'],
  product: ['Перебор с повторениями', '#/class/11/lessons/product'],
  permutations: ['Перестановки', '#/class/11/lessons/permutations'],
  recursion: ['Рекурсия', '#/class/11/lessons/recursion']
};
export async function fingerprint(login) {
  const bytes = new TextEncoder().encode('sborka:v1:' + login.trim().toUpperCase());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
}
