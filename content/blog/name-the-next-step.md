+++
title = "Sections list their pages"
date = 2026-09-04
description = "A section's _index.md describes the list. The pages beside it are the entries. The section file is the list, not a post, and each post is a sibling file that Zola gathers in date order."

[taxonomies]
tags = ["pages", "dates"]

[extra]
color = "#f6e3b4"
height = "210px"
+++

`sort_by = "date"` orders the blog newest first. In the template, `paginator.pages` is the slice for the current page, and `paginator.next` is the URL of the following one.

The section file is the list, not a post. `content/blog/_index.md` holds the title of the blog and the short line under it. Each post is a sibling file. Zola gathers those files and the template prints them in order.

`page.earlier` and `page.later` are the neighbouring posts when you are reading a single page. Newer points one way, older the other. The list page uses previous and next for the paginated index, which is a different pair of links.

The sidebar archive walks the same pages and groups them by year. With every post in 2026, the archive is one year and a stack of titles. Another year appears on its own when a post is dated in it.

The column on the right uses the same split as the about page: words on the left, the side block on the right. On a narrow screen the side block drops under the writing, the same way the color blocks do on about.
