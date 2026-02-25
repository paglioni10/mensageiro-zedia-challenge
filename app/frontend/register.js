document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const messageDiv = document.getElementById('registerMessage');

    try {
        const response = await fetch('/users/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            messageDiv.style.color = 'lightgreen';
            messageDiv.textContent = 'Conta criada com sucesso! Redirecionando...';
            
            setTimeout(() => {
                window.location.href = '/';
            }, 2000);
        } else {
            messageDiv.style.color = 'red';
            messageDiv.textContent = data.detail || 'Erro ao realizar cadastro.';
        }
    } catch (error) {
        messageDiv.style.color = 'red';
        messageDiv.textContent = 'Erro de conexão com o servidor.';
        console.error('Erro de conexão:', error);
    }
});