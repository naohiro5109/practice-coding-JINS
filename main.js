addEventListener('DOMContentLoaded', () => {
  const footerAccordion = document.querySelectorAll('.js-accordion');

  footerAccordion.forEach((accordion) => {
    const button = accordion.querySelector('.js-accordion-button');
    const cont = accordion.querySelector('.js-accordion-cont');
    button.addEventListener('click', () => {
      if (!accordion.classList.contains('is-open')) {
        accordion.classList.add('is-open');
        cont.style.height = cont.scrollHeight + 'px';
      } else {
        accordion.classList.remove('is-open');
        cont.style.height = 0;
      }
    });
  });
});