"""GET /api/notes/{note_id}: returns the caller's own note, 404 for anyone else's."""
import os
from datetime import datetime

os.environ.setdefault("DATABASE_URL", "mongodb://localhost/test")
os.environ.setdefault("JWT_SECRET", "test-secret-with-enough-length-for-hs256-tests")

import pytest
from fastapi.testclient import TestClient

from app.api.routes import notes as notes_module
from app.core.security import create_access_token
from app.main import app

NOW = datetime(2026, 1, 1)


class FakeNotes:
    def __init__(self, docs):
        self.docs = docs

    async def find_one(self, query):
        for doc in self.docs:
            if all(doc.get(k) == v for k, v in query.items()):
                return doc
        return None


class FakeDB:
    def __init__(self, docs):
        self.notes = FakeNotes(docs)


@pytest.fixture
def client(monkeypatch):
    docs = [
        {"_id": "n1", "user_id": "alice", "note_title": "Mine", "note_content": "hello",
         "created_on": NOW, "last_update": NOW},
        {"_id": "n2", "user_id": "bob", "note_title": "Theirs", "note_content": "secret",
         "created_on": NOW, "last_update": NOW},
    ]
    monkeypatch.setattr(notes_module, "get_db", lambda: FakeDB(docs))
    return TestClient(app)  # no context manager: lifespan (Mongo connect) is not started


def auth(user):
    return {"Authorization": f"Bearer {create_access_token({'sub': user})}"}


def test_returns_own_note(client):
    res = client.get("/api/notes/n1", headers=auth("alice"))
    assert res.status_code == 200
    body = res.json()
    assert body["note_title"] == "Mine" and body["user_id"] == "alice"


def test_other_users_note_is_404_not_403(client):
    res = client.get("/api/notes/n2", headers=auth("alice"))
    assert res.status_code == 404 and res.json()["detail"] == "Note not found"


def test_missing_note_is_404(client):
    assert client.get("/api/notes/nope", headers=auth("alice")).status_code == 404


def test_requires_a_token(client):
    assert client.get("/api/notes/n1").status_code == 401
    assert client.get("/api/notes/n1", headers={"Authorization": "Bearer junk"}).status_code == 401
