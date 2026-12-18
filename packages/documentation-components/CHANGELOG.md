# @nl-design-system-community/documentation-components

## 3.0.0

### Major Changes

- 4bb76aa: `StatusVisual` component verwijderd, omdat het niet meer gebruikt wordt.

### Minor Changes

- 97a0207: Nieuw `RelayModel` en `RelaySection` component om het Estafettemodel te tonen, en nieuwe iconen: `AccessibilitySVG`, `PatternSVG`, `ThemesSVG`, `CoreTeamSVG` en `CommunitySVG`. `ExamplesSVG` heet nu `TemplateSVG`.

## 2.0.0

### Major Changes

- cfa7aca: Publish a built version of the components.
  
  - All components are now exported from the package entry point: `import { Heading } from "@nl-design-system-community/documentation-components"`.
  - Import the styles once from `@nl-design-system-community/documentation-components/index.css`. It includes the CSS of all dependencies, so the package also works with server-side rendering (for example Astro) without extra configuration.
  - `react` and `react-dom` (18 or 19) are now peer dependencies.
  
  Breaking changes:
  
  - The package now has an `exports` map. Only the entry point, `index.css` and `src/*` can be imported.
  - `WcagList` and `WcagListItem` have been removed.
  - Components with conflicting names are exported as `CardGroupCard`, `ComponentCriteriaList` and `ComponentCriteriaListItem`.

## 1.0.0

### Major Changes

- 8846343: Initial release of the internal component library for NL Design System documentation websites.
