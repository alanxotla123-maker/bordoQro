# S3 media bucket setup

No hay credenciales de AWS configuradas en el entorno actual, asi que las 7 fotos ya viven optimizadas en `public/portfolio/` para que funcionen desde hoy en GitHub Pages.

Cuando tengas `aws` CLI autenticado (`aws configure`):

```bash
chmod +x infra/s3/upload.sh
./infra/s3/upload.sh bordoqro-media us-east-1
```

Despues define la variable para que el sitio cargue las fotos directo desde S3 (o CloudFront / Cloudflare R2):

```env
NEXT_PUBLIC_MEDIA_BASE_URL=https://bordoqro-media.s3.us-east-1.amazonaws.com
```

En GitHub Actions agregala como variable del repositorio (`Settings -> Secrets and variables -> Actions -> Variables -> NEXT_PUBLIC_MEDIA_BASE_URL`) y pasala en `.github/workflows/deploy-pages.yml`.
