# Backend

## Local development

```bash
python -m venv .venv
.venv\\Scripts\\activate
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

API docs are available at `http://localhost:8000/docs`.
