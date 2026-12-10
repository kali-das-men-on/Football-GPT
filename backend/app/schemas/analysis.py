from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class PlayerScore(BaseModel):
    name: str
    summary: str
    score: float


class AnalysisResult(BaseModel):
    players: List[PlayerScore]
    overall_summary: str


class AnalyzeRequest(BaseModel):
    players: List[str] = Field(..., min_length=1, max_length=8)


class AnalyzeResponse(BaseModel):
    analysis: AnalysisResult


class AnalysisHistoryResponse(BaseModel):
    id: int
    players: str
    analysis_result: str
    created_at: datetime

    class Config:
        from_attributes = True


class AnalysisHistoryList(BaseModel):
    analyses: List[AnalysisHistoryResponse]
    total: int
    page: int
    page_size: int