+++
title = "Pagination"
description = "The list can split."
weight = 10

[taxonomies]
categories = ["Content"]
+++

`paginate_by` on a section cuts a long list into pages. The first page is the section URL. Later pages live under `page/2/` and so on.

Each page of the list uses the same template. Only the set of posts changes. Previous and next links come from the paginator, not from a hand-written menu.
