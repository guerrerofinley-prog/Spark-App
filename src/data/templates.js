/*
  TEMPLATES: the quick-start circles on the Home screen.
  Tapping a circle makes a new task with these steps.

  Try this: add your own circle. Copy one block { ... },
  paste it at the end, and change the words and the emoji.
*/
export const templates = [
  {
    id: 'room',            // a short unique name (no spaces)
    emoji: '🧺',           // shown inside the circle
    label: 'Tidy room',    // shown under the circle (keep it short)
    title: 'Tidy my room', // the name of the task it makes
    steps: [
      'Put clothes in the basket',
      'Throw away any rubbish',
      'Make the bed',
      'Clear the desk',
      'Put 5 things back where they live',
    ],
  },
  {
    id: 'homework',
    emoji: '📚',
    label: 'Homework',
    title: 'Start my homework',
    steps: [
      'Get out the subject that is due first',
      'Read the instructions once',
      'Do the first question only',
      'Do the next three',
      'Pack it in your bag',
    ],
  },
  {
    id: 'pack',
    emoji: '🎒',
    label: 'Pack bag',
    title: 'Pack my bag',
    steps: [
      "Check tomorrow's timetable",
      'Books and folders',
      'Pencil case and charger',
      'Water bottle and snack',
      'Put the bag by the door',
    ],
  },
  {
    id: 'morning',
    emoji: '☀️',
    label: 'Morning',
    title: 'Morning routine',
    steps: ['Drink a glass of water', 'Get dressed', 'Eat breakfast', 'Brush teeth', 'Grab your bag'],
  },
  {
    id: 'chores',
    emoji: '🧽',
    label: 'Chores',
    title: 'Do one chore',
    steps: [
      'Pick one chore',
      'Get what you need for it',
      'Set a 10 minute timer',
      'Work until the timer ends',
      'Put everything away',
    ],
  },
]
