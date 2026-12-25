# The release, latest, help and hooks targets, which a repository's Makefile
# includes from .shared/ at a pinned commit of this repository (dev-ci-github,
# "Release from a tag"). Set before the include, or on the command line:
#   FIRST_VERSION  the version the first release takes, default 0.1.0
#   HOOKS_DIR      where `make hooks` points core.hooksPath, default scripts/hooks
# A repository adds its own refusals by giving `release-guard` a recipe, which
# `release` runs before it derives a version or tags.

FIRST_VERSION ?= 0.1.0
HOOKS_DIR     ?= scripts/hooks
TYPE          ?= patch
VERSION       ?=

.PHONY: help hooks latest release release-guard

# Plain semver only, as release.yml's release tag filter takes it: TYPE derives
# a release version, and a prerelease tag is made by hand.
RELEASE_VERSION_REGEX := ^v?[0-9]+\.[0-9]+\.[0-9]+$$

# The highest release version among the v* tags, without its v; nothing when none.
RELEASE_LATEST = git tag -l 'v*' | { grep -E '$(RELEASE_VERSION_REGEX)' || true; } | sed 's/^v//' | sort -V | tail -1

## help — list the targets
help:
	@awk -F' — ' '/^## /{ sub(/^## /, ""); printf "  make %-18s %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

## hooks — opt in to the repository's git hooks; unset core.hooksPath to opt out
hooks:
	git config core.hooksPath $(HOOKS_DIR)
	@echo "core.hooksPath set to $(HOOKS_DIR)"

## latest — print the most recent version tag
latest:
	@$(RELEASE_LATEST)

release-guard:

## release — tag and push the next version (TYPE=patch|minor|major, or VERSION=1.2.3)
release: release-guard
	@set -e; \
	if [ -n "$(VERSION)" ]; then \
		VERSION=$$(printf '%s\n' "$(VERSION)" | sed 's/^v//'); \
		if ! printf '%s\n' "$$VERSION" | grep -Eq '$(RELEASE_VERSION_REGEX)'; then \
			echo "Error: Invalid version format '$$VERSION'. Must match semver format (e.g., 1.0.0)" >&2; \
			exit 1; \
		fi; \
	else \
		CURRENT=$$($(RELEASE_LATEST)); \
		if [ -z "$$CURRENT" ]; then \
			VERSION='$(FIRST_VERSION)'; \
		else \
			case '$(TYPE)' in \
			major|minor|patch) ;; \
			'') echo "Error: TYPE must be specified (major, minor, or patch) when VERSION is not provided" >&2; exit 1 ;; \
			*) echo "Error: Invalid version bump type '$(TYPE)'. Must be major, minor, or patch" >&2; exit 1 ;; \
			esac; \
			VERSION=$$(printf '%s\n' "$$CURRENT" | awk -F. -v type='$(TYPE)' '{ \
				if (type == "major") print $$1+1".0.0"; \
				else if (type == "minor") print $$1"."$$2+1".0"; \
				else print $$1"."$$2"."$$3+1 }'); \
		fi; \
	fi; \
	TAG="v$$VERSION"; \
	if git ls-remote --exit-code --tags origin "refs/tags/$$TAG" >/dev/null 2>&1; then \
		echo "Error: Tag $$TAG already exists on origin"; \
		exit 1; \
	fi; \
	git tag -a "$$TAG" -m "Release $$VERSION" && \
	git push origin "$$TAG" && \
	echo "Released: $$TAG"
