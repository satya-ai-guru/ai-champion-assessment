#!/usr/bin/env bash
set -euo pipefail

SERVICE_NAME="${SERVICE_NAME:-ai-champion-assessment}"
REGION="${REGION:-us-east1}"
PROJECT_ID="${GOOGLE_CLOUD_PROJECT:-$(gcloud config get-value project 2>/dev/null || true)}"
GEMINI_MODEL="${GEMINI_MODEL:-gemini-3.5-flash-lite}"

if [[ -z "$PROJECT_ID" ]]; then
  echo "Error: Set GOOGLE_CLOUD_PROJECT or run 'gcloud config set project YOUR_PROJECT_ID' first."
  exit 1
fi

echo "Building production bundle..."
npm run build

STAGING_DIR="$(mktemp -d)"
trap 'rm -rf "$STAGING_DIR"' EXIT

cp -r dist "$STAGING_DIR/dist"
cp server.js package.json package-lock.json "$STAGING_DIR/"
(cd "$STAGING_DIR" && npm ci --omit=dev --no-audit --no-fund)

ENV_ARGS=()
if [[ -n "${GEMINI_API_KEY:-}" ]]; then
  echo "Enabling live Gemini AI Coaching endpoint (${GEMINI_MODEL})..."
  ENV_ARGS+=(--set-env-vars "GEMINI_API_KEY=${GEMINI_API_KEY},GEMINI_MODEL=${GEMINI_MODEL}")
fi

echo "Deploying ${SERVICE_NAME} to Google Cloud Run (project=${PROJECT_ID}, region=${REGION})..."
gcloud alpha run deploy "${SERVICE_NAME}" \
  --source "${STAGING_DIR}" \
  --no-build \
  --base-image nodejs22 \
  --project "${PROJECT_ID}" \
  --region "${REGION}" \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 5 \
  "${ENV_ARGS[@]}" \
  --quiet

echo "Deployment complete!"
