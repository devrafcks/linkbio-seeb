document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    
    const setIcon = (isDark) => {
        toggleButton.innerHTML = isDark 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>'; 
    };

    // 1. Carrega o tema salvo
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let isDark = false;
    
    if (savedTheme === 'dark' || (savedTheme === null && prefersDark)) {
        body.classList.add('dark-theme');
        isDark = true;
    }

    setIcon(isDark);

    toggleButton.addEventListener('click', () => {
        const currentlyDark = body.classList.toggle('dark-theme');
        
        localStorage.setItem('theme', currentlyDark ? 'dark' : 'light');
        
        setIcon(currentlyDark);
    });
});