// Каталог работает без загрузки кода занятий.
function lessonCard(route, title) {
  const logic = route.includes('/logic-');
  return {route, title, card: () =>
    `<a class="sl-card${logic ? ' ll-card' : ''}" href="#${route}">${logic ? '<span></span>' : ''}
      <strong>${safe(title)}</strong>${icon('arrow')}</a>`};
}

function pythonLesson(id, title) {
  const exam = {files:17, recursion:16, product:8, permutations:8, turtle:6}[id];
  return {
    card: () => `<a class="sl-card" href="#/class/11/lessons/${id}">

      <span style="display:grid;gap:5px;min-width:0">${exam ? `<small class="ui-caption">ЕГЭ № ${exam}</small>` : ''}<strong>${title}</strong></span>${icon('arrow')}</a>`
  };
}

const classMaterials = {
  7: [
    {
      id: 'information-processes',
      vpr: [[5, 'Логические задачи'], [9, 'Передача информации']],
      title: 'Информация и информационные процессы',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'information-representation',
      vpr: [[6, 'Кодирование'], [7, 'Единицы измерения'], [8, 'Объём информации']],
      title: 'Представление информации',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'computer',
      trainers: [{label: "Сборка компьютера", href: "#/train/pc"}],
      vpr: [[1, 'Устройства компьютера']],
      title: 'Компьютер – универсальное устройство обработки данных',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'programs-and-data',
      vpr: [[2, 'Файлы и папки'], [3, 'Расширения файлов'], [13, 'Поиск файлов и текста']],
      trainers: [{label: 'Виртуальный компьютер', href: '#/class/7/practice/programs-and-data'}],
      test: {label: 'Тест № 5. Программное обеспечение компьютера', href: '#/class/7/test/5'},
      labs: [
        {number: 2, label: 'Программное обеспечение компьютера', href: 'practice/software/index.html'},
        {number: 3, label: 'Поиск файлов средствами операционной системы', href: 'practice/file-search/index.html'},
      ],
      title: 'Программы и данные',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'computer-networks',
      trainers: [{label: "Конструктор сетей", href: "#/train/network"}],
      vpr: [[4, 'Адрес файла в сети'], [9, 'Передача информации']],
      title: 'Компьютерные сети',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'text-documents',
      vpr: [[10, 'Объём текста'], [12, 'Форматирование'], [13, 'Поиск файлов и текста'], [14, 'Все задания']],
      title: 'Текстовые документы',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'computer-graphics',
      vpr: [[11, 'Кодирование цвета'], [15, 'Графический редактор']],
      title: 'Компьютерная графика',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'multimedia-presentations',
      vpr: [[14, 'Задача 24. Презентация «Рябина»', 'vpr7-14-24']],
      title: 'Мультимедийные презентации',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    }
  ],
  8: [
    {
      id: 'number-systems',
      vpr: [[1, 'Перевод чисел между системами счисления'], [2, 'Сравнение чисел в разных системах счисления'], [3, 'Восьмеричная и шестнадцатеричная арифметика'], [4, 'Двоичная арифметика']],
      title: 'Системы счисления',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'logic',
      trainers: [{label: 'Конструктор логических схем', href: '#/train/circuits'}],
      vpr: [[5, 'Логические высказывания'], [6, 'Таблицы истинности'], [10, 'Таблицы истинности для трёх и четырёх переменных']],
      title: 'Элементы математической логики',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'algorithms-and-programs',
      vpr: [[7, 'Алгоритмы для исполнителей'], [8, 'Исполнитель Чертёжник'], [11, 'Исполнитель Черепаха'], [12, 'Программирование Робота']],
      title: 'Исполнители и алгоритмы. Алгоритмические конструкции',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'programming-language',
      vpr: [[9, 'Анализ программы с ветвлением']],
      title: 'Язык программирования',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'algorithm-analysis',
      vpr: [[7, 'Алгоритмы для исполнителей'], [9, 'Анализ программы с ветвлением']],
      title: 'Анализ алгоритмов',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    }
  ],
  9: [
    {
      id: 'internet-safety',
      title: 'Глобальная сеть Интернет и стратегии безопасного поведения в ней',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'information-space',
      title: 'Работа в информационном пространстве',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'modeling',
      title: 'Моделирование как метод познания',
      lessons: [lessonCard('/class/9/lessons/directed-weighted-graph', 'Ориентированный и взвешенный граф'),
        lessonCard('/class/9/lessons/count-paths', 'Подсчёт количества путей в графе'),
        lessonCard('/class/9/lessons/model-math', 'Математическое моделирование'),
        lessonCard('/class/9/lessons/model-stages', 'Этапы компьютерного моделирования')],
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'algorithms-and-programs',
      lessons: [{route:'/class/9/lessons/algorithms-and-programs', title:'ОГЭ № 6. Анализ программы', card:()=>ogeSix.launch()}],
      title: 'Разработка алгоритмов и программ',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'control',
      title: 'Управление',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'spreadsheets',
      title: 'Электронные таблицы',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'it-in-society',
      title: 'Информационные технологии в современном обществе',
      slidesLocked: true,
      practiceTasks: [],
      questions: [],
      reports: []
    }
  ],
  10: [
    {
      id: 'computer-hardware',
      trainers: [{label: "Сборка компьютера", href: "#/train/pc"}],
      title: 'Устройство компьютера',
      slides: 'files/class-10/01-computer-hardware.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'software',
      title: 'Программное обеспечение (ПО)',
      slides: 'files/class-10/02-software.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'computer-networks',
      lessons: [lessonCard('/class/10/lessons/network', 'Коммуникационное оборудование сетей')],
      title: 'Компьютерные сети',
      slides: 'files/class-10/03-1-computer-networks.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'information-security',
      title: 'Информационная безопасность',
      slides: 'files/class-10/04-information-security.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'information',
      title: 'Информация',
      slides: 'files/class-10/05a-information.ppt',
      practice: '#/class/10/practice/information',
      questions: [],
      reports: []
    },
    {
      id: 'number-systems',
      title: 'Системы счисления',
      slides: 'files/class-10/05b-number-systems.ppt',
      practice: '#/class/10/practice/number-systems',
      questions: [],
      reports: []
    },
    {
      id: 'data-encoding',
      title: 'Кодирование данных',
      lessons: [lessonCard('/class/10/lessons/sound', 'Кодирование звуковой и видеоинформации')],
      slides: 'files/class-10/05c-data-encoding.ppt',
      slidesPdf: 'files/class-10/05c-data-encoding.pdf',
      practice: '#/class/10/practice/data-encoding',
      groups: dataEncodingTopicGroups,
      letteredReports: true
    },
    {
      id: 'logic',
      lessons: [lessonCard('/class/10/lessons/logic-operations', 'Логические операции'),
        lessonCard('/class/10/lessons/logic-expressions', 'Логические выражения и таблицы истинности'),
        lessonCard('/class/10/lessons/logic-laws', 'Законы алгебры логики'),
        lessonCard('/class/10/lessons/logic-synthesis', 'Синтез логических выражений'),
        lessonCard('/class/10/lessons/logic-equations', 'Логические уравнения'),
        lessonCard('/class/10/lessons/logic-venn', 'Множества и диаграммы Венна'),
        lessonCard('/class/10/lessons/logic-predicates', 'Предикаты, кванторы и множества'),
        lessonCard('/class/10/lessons/logic-gates', 'Логические элементы компьютера')],
      trainers: [{label: 'Конструктор логических схем', href: '#/train/circuits'}],
      labs: [{number: 1, label: 'Поисковые запросы', href: '#/class/10/lab/1'}],
      title: 'Логика',
      slides: 'files/class-10/06-logic.ppt',
      slidesPdf: 'files/class-10/06-logic.pdf',
      practice: '#/class/10/practice/logic',
      groups: logicTopicGroups
    }
  ],
  11: [
    {
      id: 'information',
      title: 'Информация',
      slides: 'files/class-11/11ux-1-information.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'modeling',
      title: 'Моделирование',
      slides: 'files/class-11/11ux-2-modeling.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'algorithm-theory',
      title: 'Теория алгоритмов (Python)',
      slides: 'files/class-11/11ux-3-algorithm-theory-python.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    },
    {
      id: 'python',
      title: 'Python',
      practice: '#/class/11/lessons/sieve-41', practiceTitle: 'Поиск простых чисел',
      lessons: [lessonCard('/class/11/lessons/list-comprehensions', 'Генераторы списков'),
        lessonCard('/class/11/lessons/dictionaries', 'Словари'),
        lessonCard('/class/11/lessons/winter-python', 'Новогодняя почта на Python'),
        {cardCount:2, card:()=>`<div class="sv-entry">${pythonLesson('sieve','Простые числа и решето Эратосфена').card()}
          <a class="sl-card" href="#/class/11/lessons/sieve-41">
            <span style="display:grid;gap:5px;min-width:0">
              <small style="color:#ffcb98;font-weight:600">Практическая работа</small>
              <strong>Поиск простых чисел</strong>
            </span>${icon('arrow')}</a></div>`},
        pythonLesson('files', 'Файлы в Python'), pythonLesson('recursion', 'Рекурсия'),
        pythonLesson('product', 'Перебор с повторениями'),
        pythonLesson('permutations', 'Перестановки'), pythonLesson('turtle', 'Черепаха')],
      slides: 'files/class-11/11ux-4-python.ppt',
      practiceTasks: [],
      questions: [],
      reports: []
    }
  ]
};
