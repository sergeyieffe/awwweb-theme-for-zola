+++
title = "Templates"
description = "Layouts"
weight = 3

[taxonomies]
categories = ["Content"]
+++

`base.html` draws the header and footer. A page template extends it and fills the `content` block. `{{ page.title }}` and `{{ page.content | safe }}` are the usual pieces.

One base layout keeps the menu and the footer the same on every page. A section can still point at its own template when the list needs a different shape. Shared bits, such as the category pills, live in `templates/partials/` and are included where a page needs them.
