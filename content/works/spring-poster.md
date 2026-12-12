+++
title = "The build"
description = "One command writes the HTML."
weight = 6

[taxonomies]
categories = ["Build"]
+++

`zola serve` is for writing. `zola build` is what you deploy. The `public/` directory is the site: one folder of files a host can serve as-is.

The build reads the content, the templates, and the static files, then writes HTML. The server does not need Zola if it only has to serve that folder. Run the build again after the pages change, and upload the new `public/` directory.
