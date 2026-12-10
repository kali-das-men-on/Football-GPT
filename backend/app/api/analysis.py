from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.services.analysis_service import AnalysisService
from app.schemas.analysis import AnalyzeRequest, AnalyzeResponse, AnalysisHistoryList, AnalysisHistoryResponse
from app.core.security import get_current_active_user
from app.models.user import User

router = APIRouter(prefix="/analysis", tags=["analysis"])


@router.post("/analyze", response_model=AnalyzeResponse)
def analyze_players(
    request: AnalyzeRequest,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    analysis_service = AnalysisService(db)
    return analysis_service.analyze(current_user.id, request)


@router.get("/history", response_model=AnalysisHistoryList)
def get_analysis_history(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=50),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    analysis_service = AnalysisService(db)
    return analysis_service.get_history(current_user.id, page, page_size)


@router.get("/history/{analysis_id}", response_model=AnalysisHistoryResponse)
def get_analysis_by_id(
    analysis_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    analysis_service = AnalysisService(db)
    return analysis_service.get_by_id(current_user.id, analysis_id)


@router.delete("/history/{analysis_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_analysis(
    analysis_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    analysis_service = AnalysisService(db)
    analysis_service.delete(current_user.id, analysis_id)