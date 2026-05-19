.PHONY: build serve dev clean deploy check lint

PYTHON   := .venv/bin/python
MKDOCS   := .venv/bin/mkdocs
BROWSER  := /home/yec/.local/bin/google-chrome
SITE_DIR := site
PORT     ?= 8001

build: ## Build the static site
	$(MKDOCS) build -q

serve: build ## Build and serve on port $(PORT)
	$(PYTHON) -m http.server $(PORT) --directory $(SITE_DIR)

dev: ## Start MkDocs dev server with live reload
	$(MKDOCS) serve --dirtyreload

clean: ## Remove build output
	rm -rf $(SITE_DIR)

deploy: build ## Push to GitHub (GitHub Actions will deploy)
	@git status --short
	@git diff --stat
	@echo "---"
	@echo "Commit and push manually, or use: git push origin main"

check: build ## Validate build output
	@echo "Site built to $(SITE_DIR)/"
	@find $(SITE_DIR) -name "*.html" | head -3
	@echo "---"
	@echo "Total files: $$(find $(SITE_DIR) -type f | wc -l)"

lint: ## Lint CSS (requires biome, optional)
	@biome check docs/stylesheets/extra.css 2>/dev/null || echo "biome not installed — skipping CSS lint"

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?##' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-12s\033[0m %s\n", $$1, $$2}'
