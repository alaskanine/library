// Тематики каталогу
export const TOPICS = [
  { id: 'fiction', title: 'Художня література', color: '#1f5c52' },
  { id: 'nonfiction', title: 'Нон-фікшн', color: '#7a4a2b' },
  { id: 'kids', title: 'Дитяча література', color: '#9a5b8c' },
];

export const getTopic = (id) => TOPICS.find((topic) => topic.id === id);