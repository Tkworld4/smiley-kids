// script.js — small interactivity for Nanny World

// Insert current year into footer
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scrolling for internal hero buttons (if user clicks)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = this.getAttribute('href');
    if(target.startsWith('#') && target.length>1){
      e.preventDefault();
      const el = document.querySelector(target);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Optional: client-side small validation for phone characters (not strict)
const bookingForm = document.getElementById('bookingForm');
if(bookingForm){
  bookingForm.addEventListener('submit', function(e){
    const phone = document.getElementById('phone').value.trim();
    // simple check: ensure at least 7 digits
    const digits = phone.replace(/\D/g,'');
    if(digits.length < 7){
      e.preventDefault();
      alert('Please enter a valid phone number with at least 7 digits.');
      return false;
    }
    // Let the form submit to FormSubmit (no AJAX) so email is delivered and _next works
  });
}

// WhatsApp fallback: if wa.me link fails or user wants to use local number format, we keep the provided link.
// (If you prefer a different WhatsApp link, update the href in index.html to match international format)
