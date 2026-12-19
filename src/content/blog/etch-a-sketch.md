---
title: "Etch-A-Sketch"
date: 2017-08-04
topic: JavaScript
description: "How a drawing grid keeps responding to the mouse after every cell has been replaced."
legacyPath: 2017-08-04-rick-boshae-etch-a-sketch
---

Oh man, this project was intense. I created a cross between an Etch A Sketch and a paint program with HTML, CSS, JavaScript and jQuery. There was no tutorial to follow this time. It took a lot of trial and error and Googling.

![A 16-by-16 drawing grid with a blue and red smile, color controls and a gradient switch.](./images/etch-a-sketch.png)

## What happens when you clear the grid?

In the [original drawing code](https://github.com/RBoshae/rboshae.github.io/blob/legacy-gatsby/src/assets/projects/etch-a-sketch/js/etch-a-sketch.js), clearing and resizing call the same function. It removes the table and builds a new one. Any listeners attached directly to the old cells would disappear with them.

```js
$("#grid-size-btn-container").click(setGridSizeByTable);
$("#clear-btn-container").click(setGridSizeByTable);

$(document).on("mouseenter", ".table-pixel", colorPixel);
```

The last line is what keeps the drawing surface working. The handler lives on the document. jQuery checks the selector when the mouse enters a cell, so a newly created cell works just like the one it replaced.

> **Archive note.** This example uses jQuery’s [delegated event handling](https://api.jquery.com/on/). Native `mouseenter` does not bubble. A direct translation to a single native `mouseenter` listener on the document would behave differently.
