import os
import sys
from pathlib import Path
from dotenv import load_dotenv

backend = Path(__file__).resolve().parent.parent
load_dotenv(backend / ".env")
sys.path.append(str(backend / "db"))
sys.path.append(str(backend / "auth"))

from connection import get_connection
from security import hash_password

password = os.environ.get("STAFF_PASSWORD")
if not password:
    raise SystemExit("STAFF_PASSWORD not set in backend/.env")

conn = get_connection()
conn.execute(
    "UPDATE users SET password_hash = %s WHERE role = 'staff'",
    (hash_password(password),),
)
conn.commit()
conn.close()
print("Staff password updated")