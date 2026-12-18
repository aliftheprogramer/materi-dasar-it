FROM rust:1.85-slim-bookworm AS builder

ARG MDBOOK_VERSION=0.5.4

RUN cargo install mdbook --version "${MDBOOK_VERSION}" --locked

WORKDIR /work

COPY . .
RUN bash rakit.sh

FROM nginx:1.27-alpine AS site

COPY --from=builder /work/situs/ /usr/share/nginx/html/
