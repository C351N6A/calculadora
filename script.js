document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const botones = document.querySelectorAll('button');

    botones.forEach(boton => {
        boton.addEventListener('click', () => {
            const valorBoton = boton.textContent;

            if (boton.classList.contains('limpiar')) {
                display.value = '';
            } else if (boton.classList.contains('igual')) {
                try {
                    display.value = eval(display.value);
                } catch {
                    display.value = 'Error';
                }
            } else {
                display.value += valorBoton;
            }
        });
    });
});