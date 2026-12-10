import json
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.repositories.analysis_repository import AnalysisRepository
from app.schemas.analysis import AnalyzeRequest, AnalyzeResponse, AnalysisResult, AnalysisHistoryResponse, AnalysisHistoryList
from app.agent.agent_service import analyze_players


class AnalysisService:
    def __init__(self, db: Session):
        self.analysis_repo = AnalysisRepository(db)

    def analyze(self, user_id: int, request: AnalyzeRequest) -> AnalyzeResponse:
        try:
            result = analyze_players(request.players)
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail=f"Analysis failed: {str(e)}"
            )
        
        players_str = ", ".join(request.players)
        analysis_json = json.dumps(result.model_dump())
        
        self.analysis_repo.create(user_id, players_str, analysis_json)
        
        return AnalyzeResponse(analysis=result)

    def get_history(
        self,
        user_id: int,
        page: int = 1,
        page_size: int = 10
    ) -> AnalysisHistoryList:
        analyses, total = self.analysis_repo.get_user_analyses(user_id, page, page_size)
        return AnalysisHistoryList(
            analyses=[AnalysisHistoryResponse.model_validate(a) for a in analyses],
            total=total,
            page=page,
            page_size=page_size
        )

    def get_by_id(self, user_id: int, analysis_id: int) -> AnalysisHistoryResponse:
        analysis = self.analysis_repo.get_by_id(analysis_id, user_id)
        if not analysis:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Analysis not found"
            )
        return AnalysisHistoryResponse.model_validate(analysis)

    def delete(self, user_id: int, analysis_id: int) -> None:
        analysis = self.analysis_repo.get_by_id(analysis_id, user_id)
        if not analysis:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Analysis not found"
            )
        self.analysis_repo.delete(analysis)