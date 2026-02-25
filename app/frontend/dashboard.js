document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const userName = localStorage.getItem('userName');

    if (!token) {
        window.location.href = '/';
        return;
    }

    document.getElementById('userNameDisplay').textContent = userName;
    loadTemplates();
});

async function loadTemplates() {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch('/templates/', {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.status === 401) {
            logout();
            return;
        }

        const templates = await response.json();
        const tableBody = document.getElementById('templateTableBody');
        tableBody.innerHTML = '';

        templates.forEach(t => {
            const row = `
                <tr>
                    <td>${t.title}</td>
                    <td>${t.subject}</td>
                    <td>
                        <button onclick="openSendModal(${t.id}, '${t.title}')" style="background: var(--success-color); color: white; padding: 5px 15px; font-size: 12px;">Enviar</button>
                    </td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('beforeend', row);
        });
        document.getElementById('templateCount').textContent = `(${templates.length})`;
    } catch (error) {
        console.error('Erro ao carregar templates:', error);
    }
}

document.getElementById('templateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;

    const title = document.getElementById('templateTitle').value;
    const subject = document.getElementById('templateSubject').value;
    const body = document.getElementById('templateBody').value;

    try {
        const response = await fetch('/templates/', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title, subject, body })
        });

        if (response.ok) {
            btn.style.background = '#28a745';
            btn.textContent = 'Salvo com Sucesso!';
            document.getElementById('templateForm').reset();
            
            setTimeout(() => {
                btn.style.background = '#007bff';
                btn.textContent = originalText;
                loadTemplates();
            }, 2000);
        } else {
            alert('Erro ao salvar template.');
        }
    } catch (err) {
        alert('Erro de conexão.');
    }
});

function openSendModal(id, title) {
    document.getElementById('modalTemplateTitle').textContent = title;
    document.getElementById('sendModal').dataset.templateId = id;
    document.getElementById('sendModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('sendModal').style.display = 'none';
}

async function sendEmail() {
    const token = localStorage.getItem('token');
    const templateId = document.getElementById('sendModal').dataset.templateId;
    const name = document.getElementById('destName').value;
    const email = document.getElementById('destEmail').value;

    if (!name || !email) {
        alert('Preencha nome e e-mail do destinatário.');
        return;
    }

    try {
        const response = await fetch('/emails/send', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                template_id: parseInt(templateId),
                recipient_name: name,
                recipient_email: email
            })
        });

        if (response.ok) {
            alert('E-mail enviado com sucesso!');
            closeModal();
        } else {
            const err = await response.json();
            alert('Erro: ' + (err.detail || 'Falha no envio'));
        }
    } catch (error) {
        alert('Erro ao conectar com servidor de e-mail.');
    }
}

function logout() {
    localStorage.clear();
    window.location.href = '/';
}

document.getElementById('logoutBtn').addEventListener('click', logout);