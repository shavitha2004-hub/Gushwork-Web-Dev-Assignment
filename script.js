document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  var menuBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function() {
      mobileMenu.classList.toggle('open');
    });
  }

  // FAQ Accordion
  var faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(function(item) {
    var button = item.querySelector('.faq-question');
    button.addEventListener('click', function() {
      // Close others
      faqItems.forEach(function(otherItem) {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      
      // Toggle current
      item.classList.toggle('active');
    });
  });
});
