FROM rust:1.85-slim-bookworm

ARG MDBOOK_VERSION=0.5.4

RUN cargo install mdbook --version "${MDBOOK_VERSION}" --locked

WORKDIR /work
ENTRYPOINT ["bash", "rakit.sh"]
