from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from app.routes import user_routes, template_routes, email_routes
from app.database.models import init_db
import os

app = FastAPI(title="Mensageiro Zedia API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()

app.include_router(user_routes.router, prefix="/users", tags=["Users"])
app.include_router(template_routes.router, prefix="/templates", tags=["Templates"])
app.include_router(email_routes.router, prefix="/emails", tags=["Emails"])

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")

if os.path.exists(FRONTEND_DIR):
    app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")
else:
    print(f"ERRO CRÍTICO: Pasta frontend não encontrada em: {FRONTEND_DIR}")

@app.get("/")
def serve_login():
    return FileResponse(os.path.join(FRONTEND_DIR, "login.html"))

@app.get("/dashboard")
def serve_dashboard():
    return FileResponse(os.path.join(FRONTEND_DIR, "dashboard.html"))