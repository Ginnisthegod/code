document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('.title');
    
    title.addEventListener('click', function() {
        this.style.transform = 'scale(1.02)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});