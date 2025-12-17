const btn = document.getElementById('theme');

    btn.addEventListener('click', function () {
        // Toggle the "dark" class on body
        document.body.classList.toggle('dark');

        // Change button text based on current theme
        if (document.body.classList.contains('dark')) {
            btn.textContent = 'Switch to Light Theme';
        } else {
            btn.textContent = 'Switch to Dark Theme';
        }
    });