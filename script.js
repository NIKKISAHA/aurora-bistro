document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const reservationForm = document.getElementById('reservationForm');
    const themeToggle = document.getElementById('theme-toggle');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const body = document.documentElement;
    const menuItems = document.querySelectorAll('.menu-item');

    
    // Theme toggle
    function applyTheme(theme) {
        body.setAttribute('data-theme', theme);
        themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
        themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
        localStorage.setItem('theme', theme);
    }
    // const savedTheme = localStorage.getItem('theme') || 'dark';
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
    themeToggle.addEventListener('click', () => {
        const current = body.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Mobile nav toggle
    navToggle.addEventListener('click', () => navLinks.classList.toggle('active'));

    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
            navLinks.classList.remove('active'); // close mobile menu
        });
    });

    // Single scroll handler
    function handleScroll() {
        const scrollY = window.scrollY;
        const screenHeight = window.innerHeight;

        // Header effect
        if(scrollY > 50){
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Menu fade-in
        menuItems.forEach((item, index) => {
            if(item.getBoundingClientRect().top < screenHeight * 0.9){
                setTimeout(()=> item.classList.add('menu-item-visible'), index*150);
            }
        });
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll);

    // Reservation form submit
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const container = reservationForm.parentElement;
        const oldMsg = container.querySelector('.confirmation-message');
        if(oldMsg) oldMsg.remove();

        const msg = document.createElement('p');
        msg.classList.add('confirmation-message');
        msg.textContent = '✨ Reservation Confirmed! We will be in touch shortly. ✨';
        container.appendChild(msg);
        msg.scrollIntoView({behavior:'smooth', block:'center'});
        reservationForm.reset();
    });
});
