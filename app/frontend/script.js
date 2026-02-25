const registerForm = document.getElementById('registerForm');
const registerMessage = document.getElementById('registerMessage');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('http://127.0.0.1:8000/users/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        if (response.ok) {
            registerMessage.style.color = 'lightgreen';
            registerMessage.textContent = 'Cadastro realizado com sucesso!';
            registerForm.reset();
        } else {
            const data = await response.json();
            registerMessage.style.color = 'red';
            registerMessage.textContent = data.detail || 'Erro no cadastro';
        }
    } catch (error) {
        registerMessage.style.color = 'red';
        registerMessage.textContent = 'Erro de conexão com o servidor';
        console.error(error);
    }
});