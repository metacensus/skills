# Included from .shared/ at a pinned commit; dev-ci-github, "Release from a tag".
# It owns TYPE, VERSION and YES. A repository sets these before the include:
#   FIRST_VERSION    the first release's version
#   HOOKS_DIR        where `make hooks` points core.hooksPath; empty for no hooks target
#   RELEASE_CONFIRM  a line release prints, $$TAG naming the tag, before it asks to
#                    proceed (YES=1 answers); empty for no prompt
#   RELEASE_OWN      non-empty when the repository defines release itself
# and gives release-guard a recipe for its own refusals, which runs in its own
# shell before release derives a version.

FIRST_VERSION   ?= 0.1.0
HOOKS_DIR       ?= scripts/hooks
RELEASE_CONFIRM ?=
RELEASE_OWN     ?=
TYPE            ?= patch
VERSION         ?=
YES             ?=

.PHONY: help latest release release-guard

# Plain semver only, matching release.yml's release tag filter.
RELEASE_VERSION_REGEX := ^v?[0-9]+\.[0-9]+\.[0-9]+$$

RELEASE_LATEST = git tag -l 'v*' | { grep -E '$(RELEASE_VERSION_REGEX)' || true; } | sed 's/^v//' | sort -V | tail -1

RELEASE_MK := $(lastword $(MAKEFILE_LIST))
# This file's targets a repository turned off, which help leaves out.
RELEASE_OFF := $(if $(HOOKS_DIR),,hooks) $(if $(RELEASE_OWN),release)

## help — list the targets
help:
	@awk -F' — ' -v mk='$(RELEASE_MK)' -v off=' $(RELEASE_OFF) ' '/^## /{ sub(/^## /, ""); if (FILENAME == mk && index(off, " " $$1 " ")) next; printf "  make %-18s %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

ifneq ($(HOOKS_DIR),)
.PHONY: hooks
## hooks — opt in to the repository's git hooks; unset core.hooksPath to opt out
hooks:
	git config core.hooksPath $(HOOKS_DIR)
	@echo "core.hooksPath set to $(HOOKS_DIR)"
endif

## latest — print the most recent version tag
latest:
	@CURRENT=$$($(RELEASE_LATEST)); if [ -n "$$CURRENT" ]; then echo "v$$CURRENT"; fi

release-guard:

ifeq ($(RELEASE_OWN),)
## release — tag and push the next version (TYPE=patch|minor|major, or VERSION=1.2.3)
release: release-guard
	@set -e; \
	if [ -n "$(VERSION)" ]; then \
		VERSION=$$(printf '%s\n' "$(VERSION)" | sed 's/^v//'); \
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
	if ! printf '%s\n' "$$VERSION" | grep -Eq '$(RELEASE_VERSION_REGEX)'; then \
		echo "Error: Invalid version format '$$VERSION'. Must match semver format (e.g., 1.0.0)" >&2; \
		exit 1; \
	fi; \
	TAG="v$$VERSION"; \
	if git ls-remote --exit-code --tags origin "refs/tags/$$TAG" >/dev/null 2>&1; then \
		echo "Error: Tag $$TAG already exists on origin"; \
		exit 1; \
	fi; \
	if [ -n "$(RELEASE_CONFIRM)" ]; then \
		echo "$(RELEASE_CONFIRM)"; \
		if [ "$(YES)" != "1" ]; then \
			if [ -t 0 ]; then \
				printf "Proceed? [y/N] "; read -r reply; \
				case "$$reply" in y|Y|yes|YES) ;; *) echo "Aborted."; exit 1;; esac; \
			else \
				echo "Refusing to release non-interactively; pass YES=1 if you mean it."; \
				exit 1; \
			fi; \
		fi; \
	fi; \
	git tag -a "$$TAG" -m "Release $$VERSION" && \
	git push origin "$$TAG" && \
	echo "Released: $$TAG"
endif
