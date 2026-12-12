+++
title = "Config"
description = "One file for the site."
weight = 12

[taxonomies]
categories = ["Site"]
+++

`config.toml` holds the title, the base URL, the menu, and the taxonomies. Templates read those values instead of hard-coding them.

Change the menu there and every page that uses the base template picks it up. The file is not a page. It is the site's settings.
