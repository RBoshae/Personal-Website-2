---
title: "Exporting My Personal Website to Gatsby"
date: 2018-08-14
topic: Gatsby
description: "Why I moved this site from Jekyll to Gatsby, and how the filenames became permanent links."
legacyPath: 2018-08-14-exported-website-to-gatsby
---

## Why the move?

I built my first personal site to learn web development. It used Jekyll, and along the way I picked up HTML, CSS, JavaScript, jQuery and some Ruby.

Since then, React, GraphQL and Node have caught my attention. I like getting my hands dirty, so transforming the old project into this one felt like a natural next step. I also love the thrill of a challenge.

## How the old URLs worked

In the [Gatsby build](https://github.com/RBoshae/rboshae.github.io/blob/legacy-gatsby/gatsby-node.js), each Markdown file got a slug based on its path. This is the line that made the filename matter.

```js
const slug = createFilePath({ node, getNode, basePath: `pages` })
```

The build used the first character after the leading slash to choose a template. A `2` meant a dated post, like the [React article](/blog/huddle/). Everything else used the project template. That worked as long as every article filename started with a year.

> **Migration note.** This describes the 2018 build. The site now uses Astro. The old paths are kept with each article so an old bookmark still reaches the right page.
