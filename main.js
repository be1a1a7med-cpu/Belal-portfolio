
// Initialize AOS
AOS.init({duration:700, once:true});

// VanillaTilt is applied via data-tilt attribute in hero-left
// Smooth scroll for nav links
document.querySelectorAll('.nav-list a').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    const href = this.getAttribute('href');
    const el = document.querySelector(href);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// set year
document.getElementById('year').textContent = new Date().getFullYear();
