from .models import DB_PATH
import sqlite3

def get_connection():
    return sqlite3.connect(DB_PATH)