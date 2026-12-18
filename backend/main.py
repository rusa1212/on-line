from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="On-line Community API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CharacterPayload(BaseModel):
    preset: str
    skin: str
    hair: str
    hairColor: str
    eyes: str
    outfit: str
    pants: str
    shoes: str
    accessories: list[str] = []
    background: str


class RoomPayload(BaseModel):
    furniture: list[dict]


characters: list[dict] = []
rooms: dict[str, dict] = {}


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "on-line-api"}


@app.post("/api/characters", status_code=201)
def save_character(character: CharacterPayload):
    saved = character.model_dump()
    saved["characterId"] = f"char-{len(characters) + 1}"
    characters.append(saved)
    return saved


@app.get("/api/rooms/default")
def load_default_room():
    return rooms.get("default", {"furniture": []})


@app.put("/api/rooms/default")
def save_default_room(room: RoomPayload):
    saved = room.model_dump()
    rooms["default"] = saved
    return saved
