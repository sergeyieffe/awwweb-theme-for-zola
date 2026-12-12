+++
title = "Static files"
description = "Assets"
weight = 7

[taxonomies]
categories = ["Build"]
+++

Put CSS, images, and other files in `static/`. Zola copies them into `public/` next to the generated HTML.

A file at `static/css/style.css` is served from `/css/style.css`. Nothing in that folder is turned into a page. It is copied through so the templates can point at it.
