---
title: "Learning Javascript"
date: 2017-07-24
topic: JavaScript
description: "A Project Euler exercise and the one line that keeps multiples of 15 from being counted twice."
legacyPath: 2017-07-24-rick-boshae-learning-javascript
---

Woohoo! I’ve started incorporating JavaScript into my projects. I owe [Codecademy](https://www.codecademy.com/learn) a big thank you for their JavaScript tutorial. Given my background in programming, the basics were easy to pick up. So far I’ve used JavaScript to solve problems on [Project Euler](https://projecteuler.net/) and add interactive features to my webpage.

## Counting each number once

The first exercise asks for the sum of the positive multiples of 3 or 5 below a limit. Below 10, the numbers are 3, 5, 6 and 9. Their sum is 23.

Here’s the working loop from [my original solution](https://github.com/RBoshae/rboshae.github.io/blob/legacy-gatsby/src/assets/projects/project-euler/js/problem-1/multiples-of-factors.js), reformatted for readability.

```js
function findNaiveSum(factors, upperBound) {
    var sum = 0;
    for (var i = 1; i < upperBound; i++) {
        for (var j = 0; j < factors.length; j++) {
            if (i % factors[j] === 0) {
                sum += i;
                break;
            }
        }
    }
    return sum;
}

findNaiveSum([3, 5], 10); // 23
findNaiveSum([3, 5], 16); // 60
```

The first example passes even if you remove the `break`. Try the second one. When `i` reaches 15, both factors divide it. The `break` exits the inner loop after the first match. Without it, the result jumps from 60 to 75.

> **Archive note.** The original file also sketches a faster approach using arithmetic series. That function was unfinished. The example above uses only the working implementation.
