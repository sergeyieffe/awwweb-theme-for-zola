+++
title = "What you upload"
date = 2026-11-02
description = "Upload the built files, not the theme folder. The server only has to serve HTML."

[taxonomies]
tags = ["writing", "forms", "build"]

[extra]
color = "#d4e8f8"
height = "420px"
+++

`zola build` reads the content, the templates, and the static files, then writes HTML into `public/`. The posts you are reading are Markdown in the project. The pages a browser opens are the files in that output folder.

Upload `public/`, not the theme folder. The server does not need Zola installed if it is only serving the built files. Search still works, because the index is a script the build already wrote.

Preview before that. `zola serve` rebuilds while you edit and opens the site locally. When the post is long enough and the color, title, and date look right, build once more and upload the result.

A longer post is still one file. Add paragraphs under the title. The list page shows the description, not the whole body, so the index stays a list. The full writing is on the post.

Nothing in the upload step is special to the blog. The same `public/` folder holds the home page, the projects, and about. One build, one folder, one place to put the files.
