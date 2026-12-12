+++
title = "A page is one Markdown file"
date = 2026-03-02
description = "Each post is a file in content/blog/. The filename becomes the URL slug. The title and date live at the top of the file, and the paragraphs below are the post. Change the file, build again, and the page changes with it."

[taxonomies]
tags = ["pages", "writing", "files"]

[extra]
color = "#f7c6d0"
height = "300px"
+++

`content/blog/one-job-per-page.md` is served at `/blog/one-job-per-page/`. The `title` and `date` live at the top of the file. The paragraphs below are the post.

One file is one page. The blog list does not need a second place to store the title, the date, or the body. Change the file, build again, and the page changes with it.

Set `template` when a post should not use the default `page.html`. Most posts can leave that line out. The section already points at the blog layout, and a single post picks up the page template on its own.

Keep the filename short. It becomes the last part of the URL, and it stays there after you rename the title. If the slug should change, rename the file and update any links that pointed at the old one.

A post can be mostly words. The color block at the top is only a marker, so the list and the page have a shape before the first paragraph. The writing is still the page.
