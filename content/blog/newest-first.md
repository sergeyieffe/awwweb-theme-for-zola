+++
title = "Newest first"
date = 2026-04-20
description = "The date on a post is what the list sorts by. The filename is only the URL. Change the date and the post moves. Rename the file and the address changes. The list only cares about the date."

[taxonomies]
tags = ["writing", "dates"]
+++

The blog index sorts by date, newest first. Rename a file and the URL changes. Change the date and the post moves in the list. Those are separate facts, and the list only cares about the date.

Write the date as a full day, `2026-04-20`. The index, the archive, and the line under the title all read that same value. There is no second date hiding in the filename.

Older posts stay reachable. The pager at the bottom of the index steps through the slices, and each post links to the one before it and the one after it. Nothing drops off the site because a newer file was added.

A draft you are not ready to publish can stay out of `content/blog/` until the date is real. Once the file is there and the site is built, the list will show it in order.

If two posts share a day, keep the titles distinct. The sort is stable enough to read. The reader still needs a title that says which page they are opening.
