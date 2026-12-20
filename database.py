import os

DB_HOST = os.environ.get("DB_HOST", "db.internal.local")
DB_USER = os.environ.get("DB_USER", "admin")
DB_PASSWORD = os.environ.get("DB_PASSWORD")
