+++
title = "Tags become archive pages"
date = 2026-06-18
description = "A tag in front matter is enough. Zola creates the tag list and each tag's page. A post can carry more than one tag, and the pills under the title link back to those pages."

[taxonomies]
tags = ["forms", "writing", "search"]

[extra]
color = "#bfe6d4"
height = "510px"
+++

Add the tag under `[taxonomies]` and the site grows a page for that tag. The templates in `templates/tags/` decide how the list and the single tag page look. You do not make a new section for every label.

A post can carry more than one tag. The same file then shows up on each of those archive pages, and the pills under the title link back to them. The tag name is the label. Keep it short enough to sit in the sidebar.

`paginate_by` on the blog section splits the index into pages, with previous and next links. Tags stay on one page here. If a tag collects a long list later, the tag template can paginate the same way the blog index does.

The sidebar lists every tag that is actually used. An unused name does not appear, because there is no page to link to. Add the tag on a post, build, and the pill shows up.

Search sits at the bottom of that sidebar. It looks through the posts already on the site. Tags and the archive stay above it, so the labels are the first thing in the column and the field is the last.
