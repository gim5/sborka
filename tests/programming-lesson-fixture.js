// Только демонстрационный материал для локальной приёмки. Не добавлять в каталог.
import {mountProgrammingLesson} from '../trainers/programming-lesson.js';
export const config={
  name:'template-preview',title:'Числа в Python',
  iconSrc:'class-art/python-product.webp',backHref:'#/class/11/lessons/python',
  finishHref:'#/class/11/lessons/python',preview:true,
  headings:{0:'Преобразование данных',2:'Закрепление'},
  cards:[
    {id:'theory',kind:0,title:'Число или строка?',
     text:'Функция <code>input()</code> считывает строку. Чтобы выполнить арифметическое действие, сначала преобразуй её в целое число.',
     note:'Функция <code>int()</code> преобразует запись целого числа в число типа int.',
     visual:'<h2>Преобразование</h2><pre>"12" → int("12") → 12</pre>'},
    {id:'example',kind:1,title:'Преобразуем и складываем',
     text:'В первой строке ввод превращается в целое число. Во второй строке к числу прибавляем 5. Запусти программу, затем измени входные данные.',
     note:'Выражение <code>int(input())</code> считывает целое число.',
     code:'a = int(input())\nprint(a + 5)',stdin:'7'},
    {id:'fields',kind:2,title:'Проверь себя',text:'Определи значения выражений в Python.',
     fields:['int("8") + 2','int("3") * 4'],answer:['10','12']},
    {id:'practice',kind:2,title:'Удвоение числа',text:'Дано целое число. Выведи удвоенное число.',
     code:'a = int(input())\n',tests:[['4','8'],['-3','-6'],['0','0']]},
    {id:'independent',kind:3,title:'Увеличь на единицу',text:'Дано целое число. Выведи число, увеличенное на 1.',
     code:'',tests:[['0','1'],['-2','-1'],['9','10']]}
  ]
};
export function mount(root){return mountProgrammingLesson(root,config);}
