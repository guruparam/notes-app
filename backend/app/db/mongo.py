from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from app.core.config import settings

client: AsyncIOMotorClient = None
db: AsyncIOMotorDatabase = None

async def connect_db():
    global client, db
    client = AsyncIOMotorClient(settings.DATABASE_URL)
    db = client.get_default_database()
    await db.command("ping")
    print("Connected to MongoDB")

async def close_db():
    global client
    if client:
        client.close()
    print("Disconnected from MongoDB")

def get_db() -> AsyncIOMotorDatabase:
    return db
