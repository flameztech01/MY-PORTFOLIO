function toggleMenu() {
    const navLinks = document.querySelector('.navlinks');
    navLinks.classList.toggle('show');
    
    // Optional: Close menu when clicking on a nav link
    const navItems = document.querySelectorAll('.navlinks a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('show');
        });
    });
}