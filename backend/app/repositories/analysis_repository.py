from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List, Optional
from app.models.user import AnalysisHistory
from app.schemas.analysis import AnalysisHistoryResponse


class AnalysisRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, user_id: int, players: str, analysis_result: str) -> AnalysisHistory:
        analysis = AnalysisHistory(
            user_id=user_id,
            players=players,
            analysis_result=analysis_result,
        )
        self.db.add(analysis)
        self.db.commit()
        self.db.refresh(analysis)
        return analysis

    def get_by_id(self, analysis_id: int, user_id: int) -> Optional[AnalysisHistory]:
        return self.db.query(AnalysisHistory).filter(
            AnalysisHistory.id == analysis_id,
            AnalysisHistory.user_id == user_id
        ).first()

    def get_user_analyses(
        self,
        user_id: int,
        page: int = 1,
        page_size: int = 10
    ) -> tuple[List[AnalysisHistory], int]:
        query = self.db.query(AnalysisHistory).filter(AnalysisHistory.user_id == user_id)
        total = query.count()
        analyses = query.order_by(desc(AnalysisHistory.created_at)).offset(
            (page - 1) * page_size
        ).limit(page_size).all()
        return analyses, total

    def get_latest_user_analysis(self, user_id: int) -> Optional[AnalysisHistory]:
        return self.db.query(AnalysisHistory).filter(
            AnalysisHistory.user_id == user_id
        ).order_by(desc(AnalysisHistory.created_at)).first()

    def delete(self, analysis: AnalysisHistory) -> None:
        self.db.delete(analysis)
        self.db.commit()