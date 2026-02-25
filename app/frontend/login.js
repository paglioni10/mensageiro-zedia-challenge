document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const showRegister = document.getElementById('showRegister');
    const registerSection = document.getElementById('registerSection');
    const registerBtn = document.getElementById('registerBtn');

    if (showRegister) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            registerSection.style.display = registerSection.style.display === 'none' ? 'block' : 'none';
            showRegister.textContent = registerSection.style.display === 'none' ? 'Cadastre-se' : 'Voltar ao Login';
        });
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch('/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.access_token);
                localStorage.setItem('userName', data.name);
                window.location.href = '/dashboard';
            } else {
                alert(data.detail || 'Erro ao fazer login');
            }
        } catch (error) {
            alert('Erro de conexão com o servidor');
        }
    });

    if (registerBtn) {
        registerBtn.addEventListener('click', async () => {
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;

            if (!name || !email || !password) {
                alert('Preencha todos os campos para cadastrar');
                return;
            }

            try {
                const response = await fetch('/users/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    alert('Cadastro realizado! Agora faça login.');
                    registerSection.style.display = 'none';
                    showRegister.textContent = 'Cadastre-se';
                    loginForm.reset();
                } else {
                    alert(data.detail || 'Erro ao cadastrar');
                }
            } catch (error) {
                alert('Erro de conexão com o servidor');
            }
        });
    }
});