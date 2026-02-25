from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List
from app.database import models
from app.services.auth import get_current_user

router = APIRouter()

class TemplateCreate(BaseModel):
    title: str
    subject: str
    body: str

class TemplateResponse(BaseModel):
    id: int
    title: str
    subject: str
    body: str

@router.post("/", response_model=dict)
def create_template(template: TemplateCreate, current_user: str = Depends(get_current_user)):
    try:
        models.create_template(template.title, template.subject, template.body)
        return {"message": "Template criado com sucesso"}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Erro ao salvar template")

@router.get("/", response_model=List[TemplateResponse])
def list_templates(current_user: str = Depends(get_current_user)):
    templates = models.list_templates()
    return [dict(t) for t in templates]

@router.get("/{template_id}", response_model=TemplateResponse)
def get_template(template_id: int, current_user: str = Depends(get_current_user)):
    template = models.get_template(template_id)
    if not template:
        raise HTTPException(status_code=404, detail="Template não encontrado")
    return dict(template)