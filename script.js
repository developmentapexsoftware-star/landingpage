/* script.js - Kirion Landing Page */

document.addEventListener('DOMContentLoaded', () => {
  // FAQ Toggle
  const faqQuestions = document.querySelectorAll('.faq-q');
  
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      
      // Cerrar otros items abiertos (opcional, para comportamiento de acordeón)
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('open')) {
          otherItem.classList.remove('open');
        }
      });
      
      item.classList.toggle('open');
    });
  });

  // Smooth Scroll para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});
