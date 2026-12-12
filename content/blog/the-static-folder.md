+++
title = "Files that are already finished"
date = 2026-01-12
description = "CSS, JavaScript, and other files in static/ are copied into the build as they are. A blog post is Markdown. The stylesheet is not. The same path in static/ is the path the browser loads."

[taxonomies]
tags = ["pages", "files"]
+++

A blog post is Markdown. The stylesheet is not. Files in `static/` are copied into the built site with the same path, so `/css/style.css` on the site is `static/css/style.css` in the theme.

That split keeps the writing in `content/` and the files the browser loads in `static/`. A post can link to either. A page URL comes from the Markdown file. A file URL comes from the static folder.

The pastel blocks on these posts are not image files. The template paints a rectangle from a color on the page. If a post needs a real picture later, put the file in `static/` and point an image at it. Until then the color is enough to mark the page.

The build does not rewrite those copied files. Change the CSS, run the build again, and the new file replaces the old one. The posts do not have to change for the site to pick up a new stylesheet.

Keep finished files out of the Markdown. A post can mention the path. It should not try to be the stylesheet, the script, or the font.
