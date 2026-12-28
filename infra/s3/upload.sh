#!/usr/bin/env bash
set -euo pipefail

BUCKET="${1:-bordoqro-media}"
REGION="${2:-us-east-1}"
ROOT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"

echo "[INFO] Creating or verifying bucket s3://${BUCKET} (${REGION})"
if ! aws s3api head-bucket --bucket "${BUCKET}" 2>/dev/null; then
  if [ "${REGION}" = "us-east-1" ]; then
    aws s3api create-bucket --bucket "${BUCKET}" --region "${REGION}"
  else
    aws s3api create-bucket --bucket "${BUCKET}" --region "${REGION}" \
      --create-bucket-configuration "LocationConstraint=${REGION}"
  fi
fi

aws s3api put-public-access-block --bucket "${BUCKET}" \
  --public-access-block-configuration \
  "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"

POLICY="$(sed "s/bordoqro-media/${BUCKET}/g" "${ROOT_DIR}/infra/s3/bucket-policy.json")"
aws s3api put-bucket-policy --bucket "${BUCKET}" --policy "${POLICY}"
aws s3api put-bucket-cors --bucket "${BUCKET}" \
  --cors-configuration "file://${ROOT_DIR}/infra/s3/cors.json"

echo "[INFO] Syncing portfolio images to s3://${BUCKET}/portfolio/"
aws s3 sync "${ROOT_DIR}/public/portfolio/" "s3://${BUCKET}/portfolio/" \
  --cache-control "public, max-age=31536000, immutable" \
  --content-type "image/webp" \
  --exclude "*" --include "*.webp"

echo "[OK] Public base URL: https://${BUCKET}.s3.${REGION}.amazonaws.com"
