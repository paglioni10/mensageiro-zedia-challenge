from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.database.models import get_template, get_user_by_email

router = APIRouter()

class EmailSendRequest(BaseModel):
    template_id: int
    recipient_email: str

@router.post("/send")
def send_email_endpoint(payload: EmailSendRequest):
    template = get_template(payload.template_id)
    recipient = get_user_by_email(payload.recipient_email)

    if not template:
        raise HTTPException(status_code=404, detail="Template não encontrado")
    if not recipient:
        raise HTTPException(status_code=404, detail="Destinatário não encontrado")

    body_content = template[3]
    personalized_body = body_content.replace("{{nome}}", recipient[1])

    print(f"--- E-MAIL ENVIADO ---")
    print(f"Para: {recipient[1]} ({payload.recipient_email})")
    print(f"Assunto: {template[2]}")
    print(f"Mensagem: {personalized_body}")
    print(f"----------------------")

    return {
        "status": "success",
        "message": f"E-mail enviado para {recipient[1]}",
        "preview": personalized_body
    }