+++
title = "Themes"
description = "Reusable"
weight = 5

[taxonomies]
categories = ["Site"]
+++

`theme.toml` names the theme. A site sets `theme = "awwweb-zola-theme"` and can override any template by placing a file at the same path in its own `templates/` folder.

The theme holds the layout, the styles, and the scripts. Content stays in the site. Changing a template in the theme changes every site that uses it, unless that site has already overridden the file.
