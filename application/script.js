// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (event) {

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// Display a message if screenshot evidence is missing

document.querySelectorAll('.evidence-link').forEach(link => {

    link.addEventListener('click', function (event) {

        const screenshot = new Image();

        screenshot.onerror = function () {
            event.preventDefault();

            alert(
                'Screenshot evidence is not available yet. ' +
                'Please add the required screenshot to the screenshots folder.'
            );
        };

        screenshot.src = this.href;

    });

});