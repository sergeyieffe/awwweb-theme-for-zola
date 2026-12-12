+++
title = "Taxonomies"
description = "Tags group the pages."
weight = 4

[taxonomies]
categories = ["Site"]
+++

Declare them in `config.toml`, then add names in a page's `[taxonomies]` table. Templates in `templates/tags/` and `templates/categories/` render the archives.

Each term gets its own list. A page can sit in more than one group. The pills on the projects page read those names and show only the matching cards.
