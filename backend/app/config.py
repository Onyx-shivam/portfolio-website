from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_env: str = "development"
    database_url: str
    allowed_origins: str = "http://localhost:5173"

    # Email notifications (Brevo HTTP API). Leave empty to disable sending.
    brevo_api_key: str = ""
    mail_sender_email: str = ""
    mail_sender_name: str = "Shivam Chavhan Portfolio"
    notify_email: str = ""
    send_confirmation: bool = True

    @property
    def origins(self) -> list[str]:
        return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()


# first change 

# from functools import lru_cache

# from pydantic_settings import BaseSettings, SettingsConfigDict


# class Settings(BaseSettings):
#     model_config = SettingsConfigDict(env_file=".env", extra="ignore")

#     app_env: str = "development"
#     database_url: str
#     allowed_origins: str = "http://localhost:5173"

#     @property
#     def origins(self) -> list[str]:
#         return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]


# @lru_cache
# def get_settings() -> Settings:
#     return Settings()
