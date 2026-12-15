#!/usr/bin/env bash

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
cd "$repo_root"

usage() {
  cat <<'EOF'
Usage:
  scripts/commit-files.sh [--prefix <text>] [--dry-run]
  scripts/commit-files.sh --split \
    --base-ref <ref> \
    --source-ref <ref> \
    --output-branch <branch> \
    [--prefix <text>] \
    [--dry-run]
EOF
}

prefix="chore"
dry_run=false
split=false
base_ref=""
source_ref=""
output_branch=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --prefix)
      prefix="$2"
      shift 2
      ;;
    --dry-run)
      dry_run=true
      shift
      ;;
    --split)
      split=true
      shift
      ;;
    --base-ref)
      base_ref="$2"
      shift 2
      ;;
    --source-ref)
      source_ref="$2"
      shift 2
      ;;
    --output-branch)
      output_branch="$2"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown argument: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
done

if [[ "$split" == false ]]; then
  if git rev-parse --verify HEAD >/dev/null 2>&1; then
    mapfile -d '' files < <(
      {
        git diff --name-only -z HEAD --
        git ls-files --others --exclude-standard -z
      } | sort -zu
    )
  else
    mapfile -d '' files < <(
      git ls-files --others --exclude-standard -z
    )
  fi

  if [[ ${#files[@]} == 0 ]]; then
    echo "No local changes found."
    exit 0
  fi

  echo "Found ${#files[@]} changed file(s)."
  for file in "${files[@]}"; do
    git add -A -- "$file"

    if git diff --cached --quiet -- "$file"; then
      echo "Skipping unchanged file: $file"
      continue
    fi

    if [[ "$dry_run" == true ]]; then
      echo "[dry-run] $prefix: update $file"
      git restore --staged -- "$file"
      continue
    fi

    git commit -m "$prefix: update $file"
  done

  exit 0
fi

if [[ -z "$base_ref" || -z "$source_ref" || -z "$output_branch" ]]; then
  echo "--base-ref, --source-ref, and --output-branch are required in split mode." >&2
  usage >&2
  exit 2
fi

git fetch origin "$base_ref" "$source_ref"

git switch -c "$output_branch" "origin/$base_ref"

mapfile -d '' files < <(git diff --name-only -z "origin/$base_ref" "origin/$source_ref")

if [[ ${#files[@]} == 0 ]]; then
  echo "No files differ between origin/$base_ref and origin/$source_ref."
  exit 0
fi

echo "Splitting ${#files[@]} changed file(s) onto $output_branch."
for file in "${files[@]}"; do
  if git cat-file -e "origin/$source_ref:$file" 2>/dev/null; then
    git checkout "origin/$source_ref" -- "$file"
  else
    git rm -f --ignore-unmatch -- "$file"
  fi

  git add -A -- "$file"

  if git diff --cached --quiet -- "$file"; then
    echo "Skipping unchanged file: $file"
    continue
  fi

  if [[ "$dry_run" == true ]]; then
    echo "[dry-run] $prefix: update $file"
    git restore --staged -- "$file"
    continue
  fi

  git commit -m "$prefix: update $file"
done

if [[ "$dry_run" == true ]]; then
  echo "Dry run complete. No commits or push were created."
  exit 0
fi

git push -u origin "HEAD:$output_branch"
