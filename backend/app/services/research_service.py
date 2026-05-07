from sqlalchemy.orm import Session
from app.models.research import Research

class ResearchService:
    @staticmethod
    def add_research(db: Session, user_id: int, title: str, description: str, link: str = None, year: int = None):
        research = Research(
            user_id=user_id,
            title=title,
            description=description,
            publication_link=link,
            publication_year=year
        )
        db.add(research)
        db.commit()
        db.refresh(research)
        return research

    @staticmethod
    def get_user_research(db: Session, user_id: int):
        return db.query(Research).filter(Research.user_id == user_id).all()
