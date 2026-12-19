---
title: "Android CSS Project"
date: 2017-06-30
topic: CSS
description: "Drawing the Android robot with positioned boxes and rounded corners."
legacyPath: 2017-06-30-rick-boshae-android-css-project
archived: true
---

It’s been exciting learning the ins and outs of HTML and CSS. I found a tutorial by The Code Player that showed how much control CSS gives you over a shape. Here’s the Android logo I built following along, using just HTML and CSS.

![A green Android robot with two white eyes, angled antennae and rounded limbs.](./images/android-logo.png)

## Two corners make the head

The head is a 220-pixel-wide box. Rounding just the top two corners gives it a curved top and leaves the bottom edge flat. Here’s the relevant CSS from [my original stylesheet](https://github.com/RBoshae/rboshae.github.io/blob/legacy-gatsby/src/assets/projects/android-logo/android.css), with the old browser prefixes omitted.

```css
.head {
    width: 220px;
    height: 100px;
    top: 32px;
    border-radius: 110px 110px 0 0;
}
```

The `top` offset works because a separate rule gives the nested boxes `position: relative`. The eyes are absolutely positioned inside the head.
