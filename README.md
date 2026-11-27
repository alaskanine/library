# Районна бібліотека «Сторінка»
SPA сайт бібліотеки. Тут інформація про бібліотеку, каталог книг за тематиками та з датами повернення, бронювання доступних книг, галерея, контакти з картою. дані зберігаються локально (JSON + localStorage).


## Технології
React 19, React Router 7 (SPA), Vite, SCSS, Leaflet.

## Структура
public/data/books.json     каталог книг (id, назва, автор, рік, тематика, дата повернення)
public/images...           фото слайдера, головної та галереї (WebP)
src/
App.jsx                маршрути сторінок
components/            багаторазові компоненти
pages/                 Home, Catalog, Gallery, Bookings, Contacts
context/               бронювання користувача (Context + localStorage)
hooks/                 useBooks — завантаження каталогу, useLocalStorage
utils/                 books.js — фільтр/пошук/сортування, date.js — дати й валідація
data/                  дані про бібліотеку, слайди, галерея, тематики, меню
styles/                SCSS: змінні, міксини, стилі за розділами


## Де що реалізовано 
Слайдер у верхньому блоці components/Slider.jsx. автопрокрутка кожні 5 с, стрілки, свій підпис на кожному слайді, слайди в data/library.js
Меню горизонтальне components/Nav.jsx, пункти в data/menu.js (styles/_header.scss)
Підменю. пункт Каталог, тематики відкриваються при наведенні (.nav__submenu) 
Контент розтягується, інші блоки нерухомі, шапка position: sticky, контент займає всю ширину (styles/_layout.scss) 
Адаптивність, без горизонтального скролу overflow-x: clip у body, гнучкі сітки з minmax, бургер-меню на телефоні (@include mobile) 
Галерея 300×300, оригінали різного розміру pages/Gallery.jsx, тут фото різних пропорцій вписуються в квадрат 
Клієнтська пагінація, до 10 елементів, pages/Catalog.jsx (PAGE_SIZE = 10, items.slice) + components/Pagination.jsx
Сортування і фільтрація. utils/books.js, selectBooks. сортування за назвою/автором/роком, фільтр за наявністю; тематика з адреси /catalog/:topicId
Пошук. поле в каталозі, пошук за назвою або автором (searchKey)
Карта в контактах. components/LibraryMap.jsx через Leaflet, маркер за координатами з data/library.js
Дата повернення книги. поле returnDate у books.json. статус рахує getAvailability у utils/books.js
Бронювання з датами початку і кінця у components/BookingModal.jsx + перевірка validatePeriod у utils/date.js. збереження в context/BookingsProvider.jsx (localStorage). перегляд і скасування на сторінці pages/Bookings.jsx
Швидкість. каталог вантажиться один раз і кешується (useBooks); useMemo для фільтрації/сортування; useDeferredValue — введення в пошук не гальмує; сторінки й карта вантажаться ліниво (lazy в App.jsx). слайди вантажаться поступово; WebP-фото; обкладинки на CSS. Lighthouse +-95.
Обробка помилок. помилка завантаження каталогу з кнопкою «Спробувати ще раз» (useBooks + StatusMessage); валідація дат бронювання; try/catch для localStorage
Повторне використання коду. Modal, StatusMessage, Pagination, BookCard, хуки useBooks і useLocalStorage, утиліти books.js і date.js
CSS-препроцесор SCSS. змінні у _variables.scss, міксини mobile/tablet/card (_mixins.scss)
SPA. React Router: переходи без перезавантаження сторінки |


