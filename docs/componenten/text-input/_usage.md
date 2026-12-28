# Gebruik Text Input

## CSS

De CSS van deze component is gepubliceerd in een npm package:

[@nl-design-system-candidate/text-input-css](https://www.npmjs.com/package/@nl-design-system-candidate/text-input-css)

Gebruik de `nl-text-input` class name op een `input` element.

```html
<input id="name" class="nl-text-input" autocomplete="name" type="text" />
```

Je kunt de CSS zo in je project installeren:

```sh
npm install --save-dev @nl-design-system-candidate/text-input-css
```

Als je een CDN gebruikt, dan kun je de CSS zo importeren:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@nl-design-system-candidate/text-input-css/dist/text-input.css"
/>
```

Gebruik je geen CDN, dan kun je de CSS uit `node_modules/` importeren:

```html
<link rel="stylesheet" href="node_modules/@nl-design-system-candidate/text-input-css/dist/text-input.css" />
```

Als je CSS imports gebruikt vanuit JavaScript:

```js
import "@nl-design-system-candidate/text-input-css/text-input.css";
```

## React

De React component is gepubliceerd in een npm package:

[@nl-design-system-candidate/text-input-react](https://www.npmjs.com/package/@nl-design-system-candidate/text-input-react)

Je kunt de npm package zo installeren:

```sh
npm install --save-dev @nl-design-system-candidate/text-input-react
```

Je kunt de React component zo gebruiken:

```jsx
import { TextInput } from "@nl-design-system-candidate/text-input-react";

export const MyPage = () => {
  return (
    <html>
      <body>
        <div>
          <TextInput id="name" autoComplete="name" />
        </div>
      </body>
    </html>
  );
};
```
