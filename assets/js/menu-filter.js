(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('menu');
    if (!root) return;

    var filterButtons = root.querySelectorAll('.filter-btn');
    var menuCategories = root.querySelectorAll('.menu-category');
    if (!filterButtons.length || !menuCategories.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selectedCategory = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.remove('bg-brand-gold', 'text-brand-black', 'font-bold', 'shadow-md');
          b.classList.add(
            'bg-brand-card',
            'text-neutral-300',
            'font-semibold',
            'border',
            'border-brand-border'
          );
        });
        btn.classList.remove(
          'bg-brand-card',
          'text-neutral-300',
          'font-semibold',
          'border',
          'border-brand-border'
        );
        btn.classList.add('bg-brand-gold', 'text-brand-black', 'font-bold', 'shadow-md');

        menuCategories.forEach(function (section) {
          var sectionCategory = section.getAttribute('data-category');
          if (selectedCategory === 'all' || selectedCategory === sectionCategory) {
            section.style.display = 'block';
            section.classList.remove('animate-fade-up');
            void section.offsetWidth;
            section.classList.add('animate-fade-up');
          } else {
            section.style.display = 'none';
          }
        });
      });
    });
  });
})();