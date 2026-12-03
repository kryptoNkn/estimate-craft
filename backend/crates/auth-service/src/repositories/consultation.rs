//! Заявки с формы консультации на главной.

use sqlx::PgPool;
use uuid::Uuid;

use crate::error::AppError;

pub struct ConsultationRepository;

impl ConsultationRepository {
    pub async fn insert(pool: &PgPool, name: &str, phone: &str) -> Result<Uuid, AppError> {
        let id = sqlx::query_scalar::<_, Uuid>(
            r#"
            INSERT INTO consultation_requests (name, phone)
            VALUES ($1, $2)
            RETURNING id
            "#,
        )
        .bind(name)
        .bind(phone)
        .fetch_one(pool)
        .await?;

        Ok(id)
    }
}
