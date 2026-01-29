from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


# ----------------------------
# Schemas (temporary)
# ----------------------------

class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    success: bool
    message: str
    token: str | None = None


# ----------------------------
# Routes
# ----------------------------

@router.post("/login", response_model=LoginResponse)
def login(data: LoginRequest):
    """
    Temporary auth stub.
    Accepts any credentials for now.
    """

    return LoginResponse(
        success=True,
        message="Login successful (stub)",
        token="dev-token"
    )


@router.post("/logout")
def logout():
    return {"success": True}


@router.post("/register")
def register():
    return {
        "success": True,
        "message": "Registration stub"
    }
