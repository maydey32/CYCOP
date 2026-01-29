import os

class Settings:
    APP_ENV = os.getenv("APP_ENV", "development")
    LAB_MODE_ONLY = True

    MAX_SCAN_DURATION = 300  # seconds
    MAX_REQUESTS_PER_TARGET = 500

    REPORT_DIR = "reports/"
    MODEL_PATH = "ml/models/latest.pkl"


settings = Settings()
