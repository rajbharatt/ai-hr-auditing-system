import asyncio
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy import text

async def test():
    # Testing with ssl=require for asyncpg
    url = "postgresql+asyncpg://neondb_owner:npg_Ci1p5RIVsvkt@ep-green-cake-aiz4plqy.c-4.us-east-1.aws.neon.tech/neondb?ssl=require"
    print(f"Testing URL: {url}")
    try:
        engine = create_async_engine(url)
        async with engine.connect() as conn:
            result = await conn.execute(text("SELECT 1"))
            print(f"Success! Result: {result.fetchone()}")
        await engine.dispose()
    except Exception as e:
        print(f"Failed: {e}")

if __name__ == "__main__":
    asyncio.run(test())
