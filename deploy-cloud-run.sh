#!/usr/bin/env bash
set -euo pipefail

SERVICE_NAME="${SERVICE_NAME:-ai-champion-assessment}"
REGION="${REGION:-us-central1}"
PROJECT_ID="${GOOGLE_CLOUD_PROJECT:-$(gcloud config get-value project 2>/dev/null || true)}"

if [[ -z "$PROJECT_ID" ]]; then
  echo "Error: Set GOOGLE_CLOUD_PROJECT or run 'gcloud config set project YOUR_PROJECT_ID' first."
  exit 1
fi

echo "Deploying ${SERVICE_NAME} to Google Cloud Run (project=${PROJECT_ID}, region=${REGION})..."

ENV_ARGS=()
if [[ -n "${GEMINI_API_KEY:-}" ]]; then
  echo "Enabling optional live Gemini AI Coaching endpoint via GEMINI_API_KEY..."
  ENV_ARGS+=(--set-env-vars "GEMINI_API_KEY=${GEMINI_API_KEY}")
fi

gcloud run deploy "${SERVICE_NAME}" \
  --source . \
  --project "${PROJECT_ID}" \
  --region "${REGION}" \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 10 \
  "${ENV_ARGS[@]}"

echo "Deployment complete!"
