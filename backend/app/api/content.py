from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.entities import (
    Category,
    Challenge,
    ChallengeFile,
    Material,
    MaterialChallenge,
    Topic,
)
from app.schemas.content import (
    CategoryResponse,
    ChallengeDetail,
    ChallengeFileResponse,
    ChallengeSummary,
    MaterialDetail,
    MaterialSummary,
    Page,
    TopicResponse,
)

router = APIRouter(tags=["Content"])

PUBLISHED = "published"

DbSession = Annotated[Session, Depends(get_db)]
PageLimit = Annotated[int, Query(ge=1, le=100, description="Размер страницы (1-100)")]
PageOffset = Annotated[int, Query(ge=0, description="Смещение от начала списка")]


def _visible_topics():
    return (
        select(Topic)
        .join(Category, Topic.category_id == Category.id)
        .where(Topic.status == PUBLISHED, Category.status == PUBLISHED)
    )


def _visible_materials():
    return (
        select(Material)
        .join(Topic, Material.topic_id == Topic.id)
        .join(Category, Topic.category_id == Category.id)
        .where(
            Material.status == PUBLISHED,
            Topic.status == PUBLISHED,
            Category.status == PUBLISHED,
        )
    )


def _visible_challenges():
    return (
        select(Challenge)
        .join(Topic, Challenge.topic_id == Topic.id)
        .join(Category, Topic.category_id == Category.id)
        .where(
            Challenge.status == PUBLISHED,
            Topic.status == PUBLISHED,
            Category.status == PUBLISHED,
        )
    )


def _not_found(detail: str) -> HTTPException:
    return HTTPException(status.HTTP_404_NOT_FOUND, detail=detail)


def _count(db: Session, statement) -> int:
    subquery = statement.order_by(None).subquery()
    return db.scalar(select(func.count()).select_from(subquery)) or 0


@router.get("/categories", response_model=list[CategoryResponse])
def get_categories(db: DbSession):
    statement = (
        select(Category)
        .where(Category.status == PUBLISHED)
        .order_by(Category.name)
    )
    return db.scalars(statement).all()


@router.get("/topics", response_model=list[TopicResponse])
def get_topics(category_id: UUID, db: DbSession):
    statement = (
        _visible_topics()
        .where(Topic.category_id == category_id)
        .order_by(Topic.name)
    )
    return db.scalars(statement).all()


@router.get("/topics/{topic_id}", response_model=TopicResponse)
def get_topic(topic_id: UUID, db: DbSession):
    topic = db.scalar(_visible_topics().where(Topic.id == topic_id))
    if topic is None:
        raise _not_found("Topic not found")
    return topic


@router.get("/materials", response_model=Page[MaterialSummary])
def get_materials(
    db: DbSession,
    topic_id: UUID | None = None,
    limit: PageLimit = 20,
    offset: PageOffset = 0,
):
    statement = _visible_materials()
    if topic_id is not None:
        statement = statement.where(Material.topic_id == topic_id)

    total = _count(db, statement)
    materials = db.scalars(
        statement.order_by(Material.title, Material.id)
        .limit(limit)
        .offset(offset)
    ).all()

    return Page[MaterialSummary](
        items=[MaterialSummary.model_validate(item) for item in materials],
        total=total,
        limit=limit,
        offset=offset,
    )


@router.get("/materials/{material_id}", response_model=MaterialDetail)
def get_material(material_id: UUID, db: DbSession):
    material = db.scalar(_visible_materials().where(Material.id == material_id))
    if material is None:
        raise _not_found("Material not found")

    challenges = db.scalars(
        _visible_challenges()
        .join(MaterialChallenge, MaterialChallenge.challenge_id == Challenge.id)
        .where(MaterialChallenge.material_id == material.id)
        .order_by(Challenge.points, Challenge.title, Challenge.id)
    ).all()

    return MaterialDetail(
        id=material.id,
        topic_id=material.topic_id,
        title=material.title,
        content_md=material.content_md,
        challenges=[ChallengeSummary.model_validate(item) for item in challenges],
    )


@router.get("/challenges", response_model=Page[ChallengeSummary])
def get_challenges(
    db: DbSession,
    topic_id: UUID | None = None,
    limit: PageLimit = 20,
    offset: PageOffset = 0,
):
    statement = _visible_challenges()
    if topic_id is not None:
        statement = statement.where(Challenge.topic_id == topic_id)

    total = _count(db, statement)
    challenges = db.scalars(
        statement.order_by(Challenge.points, Challenge.title, Challenge.id)
        .limit(limit)
        .offset(offset)
    ).all()

    return Page[ChallengeSummary](
        items=[ChallengeSummary.model_validate(item) for item in challenges],
        total=total,
        limit=limit,
        offset=offset,
    )


@router.get("/challenges/{challenge_id}", response_model=ChallengeDetail)
def get_challenge(challenge_id: UUID, db: DbSession):
    challenge = db.scalar(
        _visible_challenges().where(Challenge.id == challenge_id)
    )
    if challenge is None:
        raise _not_found("Challenge not found")

    files = db.scalars(
        select(ChallengeFile)
        .where(ChallengeFile.challenge_id == challenge.id)
        .order_by(ChallengeFile.filename, ChallengeFile.id)
    ).all()
    materials = db.scalars(
        _visible_materials()
        .join(MaterialChallenge, MaterialChallenge.material_id == Material.id)
        .where(MaterialChallenge.challenge_id == challenge.id)
        .order_by(Material.title, Material.id)
    ).all()

    return ChallengeDetail(
        id=challenge.id,
        topic_id=challenge.topic_id,
        title=challenge.title,
        description_md=challenge.description_md,
        difficulty=challenge.difficulty,
        points=challenge.points,
        files=[ChallengeFileResponse.model_validate(item) for item in files],
        materials=[MaterialSummary.model_validate(item) for item in materials],
    )
