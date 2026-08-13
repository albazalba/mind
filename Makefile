.PHONY: backend frontend test seed

backend:
	cd backend && .venv/bin/uvicorn app.main:app --reload --port 8000

frontend:
	cd frontend && npm run dev

test:
	backend/.venv/bin/pytest tests -q
	cd frontend && ./node_modules/.bin/tsc --noEmit

seed:
	cd backend && PYTHONPATH=. .venv/bin/python -m app.seed
