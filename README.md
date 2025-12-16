# Chang Ye Lab Website

Website for the Chang Ye Lab at The Hong Kong Polytechnic University.

## Development

This site is built using [MkDocs](https://www.mkdocs.org/) with the [Material theme](https://squidfunk.github.io/mkdocs-material/).

### Setup

1. Install dependencies:
   ```bash
   uv pip install -r requirements.txt
   ```

2. Serve locally:
   ```bash
   uv run mkdocs serve
   ```

3. Build:
   ```bash
   uv run mkdocs build
   ```

## Deployment

The site is automatically deployed to GitHub Pages via GitHub Actions when changes are pushed to the `main` branch.

## License

Copyright © Chang Ye Lab, The Hong Kong Polytechnic University
