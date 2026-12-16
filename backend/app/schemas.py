from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    slug: str
    title: str
    description: str
    tags: list[str]
    github_url: str | None = None
    demo_url: str | None = None
    image_url: str | None = None


class ContactIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(min_length=3, max_length=150)
    message: str = Field(min_length=10, max_length=2000)
    website: str = ""  # honeypot: real users leave this empty


class ContactOut(BaseModel):
    success: bool
    detail: str
