//! Публичная заявка на консультацию. Без аккаунта, с лимитом по IP.

use axum::{
    Json,
    extract::State,
    http::StatusCode,
    routing::post,
    Router,
};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

use crate::{
    error::AppError,
    rate_limit::auth_sensitive_layer,
    repositories::consultation::ConsultationRepository,
    state::AppState,
};

#[derive(Deserialize)]
pub struct ConsultationRequest {
    pub name: String,
    pub phone: String,
}

#[derive(Serialize)]
pub struct ConsultationResponse {
    pub id: Uuid,
}

pub fn routes(rate_limit: bool) -> Router<AppState> {
    let router = Router::new().route("/", post(create_consultation));
    if rate_limit {
        router.layer(auth_sensitive_layer())
    } else {
        router
    }
}

fn normalize_name(raw: &str) -> Result<String, AppError> {
    let name = raw.split_whitespace().collect::<Vec<_>>().join(" ");
    let len = name.chars().count();
    if !(2..=80).contains(&len) {
        return Err(AppError::Validation(
            "Имя должно быть от 2 до 80 символов".into(),
        ));
    }
    if name.chars().any(|ch| ch.is_control()) {
        return Err(AppError::Validation(
            "Имя содержит недопустимые символы".into(),
        ));
    }
    Ok(name)
}

fn normalize_phone(raw: &str) -> Result<String, AppError> {
    let mut digits: String = raw.chars().filter(|ch| ch.is_ascii_digit()).collect();
    if digits.len() == 11 && digits.starts_with('8') {
        digits.replace_range(0..1, "7");
    }
    if digits.len() == 10 {
        digits.insert(0, '7');
    }
    if digits.len() != 11 || !digits.starts_with('7') {
        return Err(AppError::Validation(
            "Укажите телефон в формате +7".into(),
        ));
    }
    Ok(format!("+{digits}"))
}

async fn create_consultation(
    State(state): State<AppState>,
    Json(body): Json<ConsultationRequest>,
) -> Result<(StatusCode, Json<ConsultationResponse>), AppError> {
    let name = normalize_name(&body.name)?;
    let phone = normalize_phone(&body.phone)?;
    let id = ConsultationRepository::insert(&state.db, &name, &phone).await?;

    if let Some(to) = state.lead_notify_email.as_deref() {
        if let Err(error) = state.mailer.send_consultation(to, &name, &phone).await {
            tracing::error!(?error, "consultation saved but notification email failed");
        }
    } else {
        tracing::info!(%id, "consultation stored");
    }

    Ok((StatusCode::CREATED, Json(ConsultationResponse { id })))
}
