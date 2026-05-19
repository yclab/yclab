.PHONY: build serve dev clean deploy check lint fmt

PYTHON   := .venv/bin/python
MKDOCS   := .venv/bin/mkdocs
SITE_DIR := site
PORT    ?= 8001

build: ## Build the static site
	$(MKDOCS) build -q

serve: build ## Build and serve on port $(PORT)
	$(PYTHON) -m http.server $(PORT) --directory $(SITE_DIR)

dev: ## Start MkDocs dev server with live reload
	$(MKDOCS) serve --dirtyreload

clean: ## Remove build output
	rm -rf $(SITE_DIR)

deploy: build ## Push to remote (GitHub Actions deploys)
	@echo "Run: git push origin main"

check: build ## Validate build output
	@echo "Site built to $(SITE_DIR)/"
	@find $(SITE_DIR) -type f | wc -l | xargs -I{} echo "Total files: {}"

fmt: ## Format CSS (requires biome)
	@biome format --write docs/stylesheets/extra.css 2>/dev/null || echo "biome not installed — skipping"

lint: ## Lint source files (requires biome)
	@biome check docs/stylesheets/extra.css 2>/dev/null || echo "biome not installed — skipping CSS lint"

status: ## Quick repo status summary
	@echo "=== Git status ==="
	@git status --short
	@echo ""
	@echo "=== Local commits ahead ==="
	@git log --oneline origin/main..HEAD 2>/dev/null || true

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?##' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-12s\033[0m %s\n", $$1, $$2}'
