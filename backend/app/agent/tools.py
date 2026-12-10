from typing import List
import requests
from langchain.tools import tool
from pydantic import BaseModel


class PlayerScore(BaseModel):
    name: str
    summary: str
    score: float


class AnalysisResult(BaseModel):
    players: List[PlayerScore]
    overall_summary: str


@tool(
    "get_football_data",
    description="Look up raw statistics and bio info for a single footballer by name.",
)
def get_football_data(name: str) -> dict:
    """Call TheSportsDB's free player-search endpoint for one player."""
    response = requests.get(
        "https://www.thesportsdb.com/api/v1/json/3/searchplayers.php",
        params={"p": name},
        timeout=10,
    )
    response.raise_for_status()
    return response.json()