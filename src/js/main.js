// 1. Подключаем normalize.css
import 'normalize.css';

// 2. Подключаем ваши основные стили (Sass)
import '../styles/main.scss';

// --- ВАШ JS КОД НИЖЕ ---

// 3. Подключаем Swiper (если планируете использовать слайдер)
import Swiper from 'swiper';
import 'swiper/css'; 
import 'swiper/css/navigation'; 
import 'swiper/css/pagination'; 

// Инициализация слайдера
// (Она сработает, когда вы добавите HTML-разметку слайдера с классом .swiper)
const swiper = new Swiper('.swiper', {
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
  },
});

console.log('Проект успешно запущен! Скрипты загружены.');

// Управление боковой панелью CPS
const sidebar = document.querySelector('#cps-sidebar');
const menuOpenButton = document.querySelector('.header__burger');
const menuCloseButton = document.querySelector('.sidebar__close');
const menuReopenButton = document.querySelector('.sidebar-reopen');

const openSidebar = () => {
  sidebar?.classList.remove('sidebar--closed');
  document.body.classList.remove('sidebar-is-closed');
  document.body.classList.add('sidebar-is-open');
};

const closeSidebar = () => {
  sidebar?.classList.add('sidebar--closed');
  document.body.classList.add('sidebar-is-closed');
  document.body.classList.remove('sidebar-is-open');
};

menuOpenButton?.addEventListener('click', openSidebar);
menuReopenButton?.addEventListener('click', openSidebar);
menuCloseButton?.addEventListener('click', closeSidebar);
