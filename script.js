document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', function (event) {
        // Prevenir el envío del formulario para validarlo con JS [cite: 43]
        event.preventDefault();
        
        // Limpiar errores previos
        clearErrors();

        // Validar campos
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        // Si todos los campos son válidos, se podría enviar el formulario
        if (isNameValid && isEmailValid && isMessageValid) {
            alert('¡Formulario enviado con éxito!');
            form.reset();
        }
    });

    function validateName() {
        const nameInput = document.getElementById('name');
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'El nombre es obligatorio.');
            return false;
        }
        return true;
    }

    function validateEmail() {
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'El correo electrónico es obligatorio.');
            return false;
        } else if (!emailRegex.test(emailInput.value)) {
            showError(emailInput, 'Por favor, introduce un correo electrónico válido.');
            return false;
        }
        return true;
    }

    function validateMessage() {
        const messageInput = document.getElementById('message');
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'El mensaje no puede estar vacío.');
            return false;
        }
        return true;
    }

    // Muestra un mensaje de error específico para un campo 
    function showError(inputElement, message) {
        const errorElement = inputElement.nextElementSibling;
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    // Oculta todos los mensajes de error
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => {
            msg.textContent = '';
            msg.style.display = 'none';
        });
    }
});