// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Button click event
document.querySelector('.cta-btn').addEventListener('click', () => {
    alert('Hoş geldiniz! Daha fazla bilgi için iletişime geçin.');
});
