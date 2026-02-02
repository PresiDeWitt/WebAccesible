// Animación de registro exitoso con Lottie
// register.json debe estar en /lottie/register.json

document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        mostrarAnimacionRegistro();
    });
});

function mostrarAnimacionRegistro() {
    document.body.classList.add('animating');
    document.querySelector('header').style.display = 'none';
    document.querySelector('main').style.display = 'none';
    document.querySelector('footer').style.display = 'none';

    let animDiv = document.createElement('div');
    animDiv.id = 'register-success';
    animDiv.setAttribute('role', 'alert');
    animDiv.innerHTML = `
        <div id="lottie-register" style="width: 320px; height: 320px;"></div>
        <h2>¡Registro completado!</h2>
    `;
    document.body.appendChild(animDiv);

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js';
    script.onload = function () {
        lottie.loadAnimation({
            container: document.getElementById('lottie-register'),
            renderer: 'svg',
            loop: false,
            autoplay: true,
            path: 'lottie/register.json',
        });
    };
    document.body.appendChild(script);

    setTimeout(() => {
        animDiv.classList.add('hidden');
        setTimeout(() => {
            animDiv.remove();
            document.body.classList.remove('animating');
            location.reload();
        }, 600);
    }, 2500);
}
