# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#hdaberi)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

### Screenshot

![Results summary component preview](./src/assets/images//preview.jpg)

### Links

- Solution URL: [Add solution URL here](https://github.com/hdaberi/results-summary-project)


## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (design tokens defined in `root.css`)
- Flexbox
- Mobile-first workflow
- Hanken Grotesk font (weights 500, 700, 800)

### Project structure

```
.
├── index.html
├── root.css          # Design tokens: colors, gradients, typography, layout widths
├── data.json         # Local results data
├── assets/           # Images, icons and fonts
├── design/           # Mobile and desktop design references
└── style-guide.md    # Colors, fonts and layout reference
```

### Design tokens

All colors, gradients and typography values from the style guide are defined as CSS custom properties on `:root` in `root.css`. Import it before your main stylesheet:

```html
<link rel="stylesheet" href="root.css" />
<link rel="stylesheet" href="style.css" />
```

Example usage:

```css
.summary-card {
  background: var(--color-white);
  color: var(--color-dark-gray-blue);
  font-family: var(--font-family);
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-medium);
}
```

### What I learned

_Add your learnings here after completing the challenge._

### Continued development

_Outline the areas you want to focus on in future projects._

### Useful resources

- [Frontend Mentor style guide](./style-guide.md) - Reference for colors, gradients and typography used in this project.

## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- Twitter - [@yourusername](https://www.twitter.com/yourusername)

## Acknowledgments

_Add anyone who helped you on this project, or delete this section._