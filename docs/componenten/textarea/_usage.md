# Gebruik Text Area

## CSS

De CSS van deze component is gepubliceerd in een npm package:

[@nl-design-system-candidate/text-area-css](https://www.npmjs.com/package/@nl-design-system-candidate/text-area-css)

Gebruik de `nl-text-area` class name op een `textarea` element:

```html
<textarea id="description" class="nl-text-area" name="description"></textarea>
```

Je kunt de CSS zo in je project installeren:

```sh
npm install --save-dev @nl-design-system-candidate/text-area-css
```

Als je een CDN gebruikt, dan kun je de CSS zo importeren:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@nl-design-system-candidate/text-area-css/dist/text-area.css"
/>
```

Gebruik je geen CDN, dan kun je de CSS uit `node_modules/` importeren:

```html
<link rel="stylesheet" href="node_modules/@nl-design-system-candidate/text-area-css/dist/text-area.css" />
```

Als je CSS imports gebruikt vanuit JavaScript:

```js
import "@nl-design-system-candidate/text-area-css/text-area.css";
```

## React

De React component is gepubliceerd in een npm package:

[@nl-design-system-candidate/text-area-react](https://www.npmjs.com/package/@nl-design-system-candidate/text-area-react)

Je kunt de npm package zo installeren:

```sh
npm install --save-dev @nl-design-system-candidate/text-area-react
```

Je kunt de React component zo gebruiken:

```jsx
import { TextArea } from "@nl-design-system-candidate/text-area-react";

export const MyPage = () => {
  return (
    <html>
      <body>
        <div>
          <TextArea id="description" name="description" />
        </div>
      </body>
    </html>
  );
};
```
