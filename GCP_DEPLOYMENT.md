# Deploying HRIS to Google Cloud Platform

## Prerequisites

1. Install Google Cloud SDK: https://cloud.google.com/sdk/docs/install
2. Have a Google Cloud Project (or create one)
3. Enable billing (free tier available)
4. Enable required APIs

## Quick Setup Commands

### 1. Login and Set Project

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

### 2. Enable Required APIs

```bash
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable sqladmin.googleapis.com
```

### 3. Create Cloud SQL PostgreSQL Instance

```bash
gcloud sql instances create hrisma-db \
  --database-version=POSTGRES_15 \
  --tier=db-f1-micro \
  --region=us-central1 \
  --root-password=YOUR_SECURE_PASSWORD
```

### 4. Create Database

```bash
gcloud sql databases create hrisma \
  --instance=hrisma-db
```

### 5. Get Database Connection String

```bash
gcloud sql instances describe hrisma-db
```

Note the connection name and create connection string:
```
postgresql://postgres:PASSWORD@INSTANCE_IP:5432/hrisma?sslmode=require
```

## Deploy to Cloud Run

### Option 1: Manual Deploy (First Time)

```bash
# Set your project ID
export PROJECT_ID=$(gcloud config get-value project)

# Deploy to Cloud Run
gcloud run deploy hrisma \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars DATABASE_URL="YOUR_DATABASE_URL" \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 10 \
  --port 3000
```

### Option 2: Using Cloud Build (Automated)

```bash
# Build and deploy
npm run deploy:gcp

# Or manually
gcloud builds submit --config cloudbuild.yaml
```

## Map Custom Subdomain

```bash
gcloud run domain-mappings create \
  --service hrisma \
  --domain hris.yourdomain.com \
  --region us-central1
```

Follow the DNS instructions Google provides to point your domain to Cloud Run.

## Environment Variables

Set in Cloud Run Console or via CLI:

```bash
gcloud run services update hrisma \
  --region=us-central1 \
  --set-env-vars="DATABASE_URL=YOUR_CONNECTION_STRING,NODE_ENV=production"
```

## Access Your Application

After deployment, get your URL:

```bash
gcloud run services describe hrisma --region=us-central1
```

## Monitor Logs

```bash
gcloud run services logs read hrisma --region=us-central1 --follow
```

## Cost Estimation

- **Cloud SQL (db-f1-micro)**: ~$7-10/month
- **Cloud Run**: Free tier (2M requests/month)
- **Cloud Build**: Free (120 builds/day)

**Total**: ~$10-15/month for small usage

## Scaling

Cloud Run auto-scales from 0 to thousands of instances based on traffic. No manual scaling needed!

## Rollback

```bash
# List revisions
gcloud run revisions list --service=hrisma

# Rollback to specific revision
gcloud run services update-traffic hrisma \
  --to-revisions=REVISION_NAME=100 \
  --region=us-central1
```

## Troubleshooting

### Database Connection Issues

Make sure your Cloud SQL instance allows connections from Cloud Run:

```bash
# Get Cloud Run service account
SERVICE_ACCOUNT=$(gcloud run services describe hrisma \
  --region=us-central1 \
  --format='value(spec.template.spec.serviceAccountName)')

# Add IAM binding
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:${SERVICE_ACCOUNT}" \
  --role="roles/cloudsql.client"
```

### Build Errors

If build fails, check logs:

```bash
gcloud builds list
gcloud builds log BUILD_ID
```

### Local Testing

Test the Docker image locally:

```bash
# Build image
docker build -t hrisma-local .

# Run locally
docker run -p 3000:3000 \
  -e DATABASE_URL="your_connection_string" \
  hrisma-local
```

## Next Steps

1. Setup custom domain in Cloud Run
2. Enable Cloud CDN for better performance
3. Setup monitoring with Cloud Monitoring
4. Configure automated backups for Cloud SQL
5. Setup CI/CD triggers from GitHub

## Useful Commands

```bash
# View service details
gcloud run services describe hrisma --region=us-central1

# Update environment variables
gcloud run services update hrisma \
  --update-env-vars KEY=VALUE \
  --region=us-central1

# Delete service
gcloud run services delete hrisma --region=us-central1

# View quotas
gcloud compute project-info describe --project=YOUR_PROJECT_ID
```

