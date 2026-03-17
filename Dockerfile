# ─────────────────────────────────────────────────────────────────────────────
# Multi-stage Dockerfile for the IBM Cloud 101 MkDocs site
#
# Stage 1 (builder) — installs Python deps and runs `mkdocs build`
# Stage 2 (runtime) — copies the generated static site into a lean nginx image
#
# The final image has NO Python runtime; it's just nginx + HTML/CSS/JS files.
# ─────────────────────────────────────────────────────────────────────────────

# ── Stage 1: Build ────────────────────────────────────────────────────────────
FROM python:3.11-slim AS builder

WORKDIR /build

# Install deps first so Docker can cache this layer.
# If only docs/ or mkdocs.yml change on the next build, pip install is skipped.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the mkdocs config and the docs source tree
COPY mkdocs.yml .
COPY docs/ docs/

# Run the static site build — outputs to /build/site/
RUN mkdocs build --strict

# ── Stage 2: Runtime ──────────────────────────────────────────────────────────
# nginx:alpine is ~10 MB; much smaller than keeping the Python image around.
FROM nginx:alpine AS runtime

# Remove the default nginx site config and replace with ours.
# Our config binds to port 8080 (IBM Cloud Code Engine's expected port).
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Copy the built site from the builder stage into nginx's web root
COPY --from=builder /build/site /usr/share/nginx/html

# Code Engine routes external traffic to this port
EXPOSE 8080

# nginx must run in the foreground (no daemon) so the container stays alive
CMD ["nginx", "-g", "daemon off;"]
