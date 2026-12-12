default:
    @just --list

check:
    zola check --skip-external-links

build:
    zola build

test: check
    @scripts/test-site.sh

serve:
    zola serve
