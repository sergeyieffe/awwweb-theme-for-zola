+++
title = "About"
template = "about.html"
sort_by = "none"

[extra]
heading = "Words and work"
lead = "A site that is mostly words and work. The page is black and white, the menu stays in place, and the projects sit in a gallery. Search is already there. The menu and the gallery come with the theme. Change the words and the layout stays the same shape. A post is one Markdown file. A project is one page in the gallery. Tags collect the posts that share a word. The sidebar on the blog is only for the blog: archive, tags, and search."
closing = "The columns are the site. Content is the pages, templates are the HTML, and the build is what turns both into the files you upload."

[[extra.swatches]]
name = "Studio"
color = "#f7c6d0"
width = "168px"

[[extra.swatches]]
name = "Identity"
color = "#bfe6d4"
width = "112px"

[[extra.swatches]]
name = "Print"
color = "#f6e3b4"
width = "196px"

[[extra.swatches]]
name = "Mark"
color = "#c9d7f2"
width = "140px"

[[extra.swatches]]
name = "Type"
color = "#e4d4f5"
width = "124px"

[[extra.columns]]
title = "Content"
items = ["Markdown pages", "Sections", "Page titles"]

[[extra.columns]]
title = "Templates"
items = ["Page HTML", "Includes", "Shared header"]

[[extra.columns]]
title = "Build"
items = ["zola serve", "zola build", "Static files"]
+++

Awwweb is a Zola theme that builds a website from plain files. There is no database and no app server in production. The output is HTML, CSS, and whatever else you put in `static/`.

A Zola site is a few folders:

- `content/` holds the Markdown pages and sections
- `templates/` holds the Tera HTML
- `static/` holds CSS, images, and other files copied as-is
- `config.toml` sets the site title, base URL, taxonomies, and theme options

`zola serve` watches those files and reloads the browser. `zola build` writes the finished site into `public/`.
