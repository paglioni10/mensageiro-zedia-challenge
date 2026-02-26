# Zedia - Email Template Manager 

Este é um sistema de gerenciamento de templates de e-mail desenvolvido como parte de um desafio técnico. A aplicação permite que usuários se cadastrem, façam login, criem templates personalizados com variáveis dinâmicas (ex: `{{nome}}`) e disparem e-mails de forma rápida e eficiente.

## Tecnologias Utilizadas

- **Backend:** FastAPI (Python 3.10+)
- **Banco de Dados:** SQLite com SQLAlchemy (ORM)
- **Segurança:** Autenticação JWT (JSON Web Tokens) e Hashing de senhas com PBKDF2.
- **Frontend:** Interface moderna com CSS Vanilla (Glassmorphism), Responsivo e Dinâmico.
- **Containerização:** Docker e Docker Compose.

## Interface e Design

O projeto conta com uma identidade visual moderna inspirada na marca **Zedia**, utilizando:
- Efeito **Glassmorphism** (transparências e desfoque).
- Tema **Dark Mode** para melhor experiência do usuário.
- Feedback visual em tempo real para ações de cadastro e envio.

## Como Executar o Projeto

### 1. Usando Docker (Recomendado)

Certifique-se de ter o Docker e o Docker Compose instalados. Na raiz do projeto, execute:

```bash
docker-compose up --build
Acesse em: `http://localhost:8000`

### 2. Execução Local (Sem Docker)

Caso prefira rodar diretamente na sua máquina:

1. **Crie um ambiente virtual:** `python -m venv .venv`
2. **Instale as dependências:** `pip install -r requirements.txt`
3. **Inicie o servidor:** `uvicorn app.main:app --reload`

---

## Documentação da API (Swagger)

Uma das grandes vantagens deste projeto é a documentação automática. Com o servidor rodando, você pode testar todos os endpoints (Login, Templates, Envio) através da interface interativa:

- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)

## Funcionalidades Implementadas

- [x] **Auth:** Registro e Login com JWT e expiração de token.
- [x] **Templates:** CRUD completo para mensagens padronizadas.
- [x] **Variáveis:** Substituição dinâmica de `{{nome}}` no corpo do e-mail.
- [x] **Frontend:** SPA (Single Page Application) com feedback visual de sucesso/erro.
- [x] **Docker:** Configuração pronta para deploy em containers.

---
Desenvolvido por Nicolas Pietro Paglioni para o desafio Full Stack Zedia.
