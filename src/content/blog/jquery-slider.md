---
title: "jQuery Interactive Slider"
date: 2017-07-31
topic: jQuery
description: "A slider tutorial called a method that had disappeared. The fix was a property with no parentheses."
legacyPath: 2017-07-31-rick-boshae-jQuery-Interactive-Slider - Copy
---

Today marks another step forward in my path to web development. I built an interactive slider using HTML, CSS, JavaScript and jQuery by following a [short video tutorial](https://www.youtube.com/watch?v=QtYP_eSVKfs).

Some of the code in the video was already out of date. The slider needed to count its images so it could jump back to the first one after the last slide. The tutorial used `.size()`. I had to change that to `.length`, and yes, I left off the parentheses on purpose.

```js
const count = $("#slider > img").length;
```

The selector matches images that are direct children of the slider. The count includes the hidden slides, which is exactly what the loop needs.

![The first of four numbered slides with Previous and Next controls below it.](./images/slider.png)

> **Compatibility note.** [jQuery removed .size() in 3.0](https://api.jquery.com/size/). The [2017 slider](https://github.com/RBoshae/rboshae.github.io/blob/legacy-gatsby/src/assets/projects/slider/js/slider.js) used jQuery 3.2.1. The excerpt declares the count locally instead of assigning to an undeclared variable.
