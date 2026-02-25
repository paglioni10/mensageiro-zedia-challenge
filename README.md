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