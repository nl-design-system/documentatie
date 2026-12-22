# Documentatie NL Design System

Hier kun je informatie vinden over algemene richtlijnen, gebruikersonderzoek, patronen etc.

We zijn nog druk bezig deze informatie aan te vullen en te verbeteren. Heb je nog documentatie of gebruikersonderzoek die we misschien kunnen gebruiken? Laat het ons dan weten.

## Help ons de documentatie te verbeteren

Voor de documentatie gebruiken we [Markdown](https://www.markdownguide.org/basic-syntax/) bestanden die we in [GitHub](https://github.com/nl-design-system/documentatie) opslaan. Hierdoor hebben we een bestandsformaat dat door vele verschillende producten ondersteund wordt en een plek waar we met versionering en reviews samen kunnen werken.
Om met al deze documentatie een website te maken gebruiken we [Astro](https://astro.build).

Fijn als je hier toevoegingen of verbeteringen aan bij wil dragen. Als je dat in Markdown kan doen is dat voor ons het allerhandigst.
Hieronder een aantal manieren waarop bijdragen voorgesteld kunnen worden.

_Note_: We zijn blij met iedere bijdrage, dat betekent niet dat alle bijdrages 1-op-1 worden overgenomen in het NL Design System. Soms hebben wij een andere visie, of moet de reden waarom de richtlijn wordt voorgesteld nog beter verscherpt of verduidelijkt worden voordat het als richtlijn in NL Design System opgenomen wordt.

### Maak een Gist en stuur hem ons op

In GitHub kun je gemakkelijk een los Markdown bestand maken met [Gist](https://gist.github.com), mits je een GitHub account hebt.
Heb je een document dat je wil bijdragen, stuur ons dan een linkje naar die gist.

### Met een pull request

1. Maak een fork van de [documentatie repository](https://github.com/nl-design-system/documentatie) door rechts bovenin op de `fork` knop te drukken
2. Draai deze fork lokaal zoals hieronder beschreven
3. Voeg documentatie toe, of verbeter bestaande documentatie
4. Commit je verbeteringen en push ze naar je fork <!-- TODO: Commit guidelines-->
5. Maak een pull request naar onze documentatie repository. <!-- TODO: PR guidelines-->

## Lokaal draaien van de website

We gebruiken `pnpm` om afhankelijkheden te installeren en de website met Astro te draaien. Zorg dat je dat eerst installeert, dat kan bijvoorbeeld met `npm`.
Heb je hulp nodig? Stel je vraag op [Slack](https://nldesignsystem.nl/slack) of stuur een e-mail naar [info@nldesignsystem.nl](mailto:info@nldesignsystem.nl).

1. Zorg dat je de repository op je computer hebt staan door de geforkte documentatie repository te clonen.
2. Open de Terminal en zorg dat je in het mapje zit waar de clone is beland
3. Draai `pnpm install` om te zorgen dat alle afhankelijkheden die Astro nodig heeft beschikbaar zijn
4. Draai `pnpm run dev` om de development server te starten.
5. In de terminal komt `Local http://localhost:4321` te staan. Wanneer je terminal dat ondersteunt kun je met `Cmd` ingedrukt deze link aanklikken
6. De website opent in je standaard browser

Om documenten aan te passen kun je de folder openen in een code editor naar keuze. Wij gebruiken in het kernteam bijvoorbeeld [VSCode](https://code.visualstudio.com) of de simpelere [Sublime](https://www.sublimetext.com).
Als je alleen markdown will aanpassen kun je ook kiezen om een los bestand aan te passen of aan te maken en een markdown editor te gebruiken zoals [iA Writer](https://ia.net/writer)

Zolang je het script in je terminal hebt draaien zal de website automatisch de opgeslagen documentatie veranderingen laten zien.
Als je de website structuur hebt aangepast dan is het nodig de website eerst te stoppen en dan opnieuw op te starten.

1. Stop het script dat de website lokaal draait met `Ctrl+C` in te typen in de terminal waar het script draait.
2. Draai `pnpm run dev` et voilà, de veranderingen worden zichtbaar.

## Lokaal de build draaien met de Apache HTTP server

Apache HTTP server wordt momenteel gebruikt voor hosting van nldesignsystem.nl. Als je [Docker](https://docs.docker.com/desktop/) geïnstalleerd hebt, dan kun je de website starten met Apache, zodat je lokale testomgeving nauwkeuriger lijkt op productie.

Het belangrijkste voordeel is dat je HTTP redirects kunt testen die in `static/.htaccess` zijn ingesteld.

1. Zorg dat je een build hebt gemaakt: `pnpm run build`
2. Start de docker container met `docker compose up`
3. Ga naar `http://localhost:8080/`
4. Je kunt nu `static/.htaccess` aanpassen.
5. Na aanpassingen in `static/.htaccess` moet er opnieuw `pnpm run build` en `docker compose up` uitgevoerd worden

## End-to-end tests

1. Start de productie versie van de website.
   - `pnpm run build && pnpm run serve` na elke wijziging
2. Draai `pnpm --filter @nl-design-system/website run test-e2e`
3. Bekijk de resultaten met `pnpm run serve:test-report`

## Visual regression tests

Gebaseerd op de blog post van Docusaurus [Upgrading frontend dependencies with confidence](https://docusaurus.io/blog/upgrading-frontend-dependencies-with-confidence-using-visual-regression-testing) gebruiken we Playwright met Argos CI voor visuele regressie-tests van de website nldesignsystem.nl.

Voeg het label `visual regression test` toe aan je pull request om Argos CI aan het werk te zetten. We hebben 5,000 screenshots per maand, verspil geen screenshots als je pull request nog niet klaar is.

[![Covered by Argos Visual Testing](https://argos-ci.com/badge-large.svg)](https://app.argos-ci.com/nl-design-system-ci/nldesignsystem.nl/reference)

## Browsers installeren

Installeer de browsers die nodig zijn voor het testen:

`pnpm --filter @nl-design-system/website run install-test-browsers`

## Toegankelijkheidstests

Draai de toegankelijkheidstests:

- `pnpm --filter @nl-design-system/website run test-a11y:next` voor de light mode tests
- `pnpm --filter @nl-design-system/website run test-a11y:next-dark` voor de dark mode tests

## Documentatie toevoegen

Schrijf je als kernteamlid content voor de website? Lees dan [AUTHORING.md](AUTHORING.md).

We schrijven documentatie waar mogelijk in herbruikbare Markdown-bestanden (`.md`). Voor pagina's waar we meerdere Markdown-bestanden samenvoegen of afwisselend tekst en HTML nodig hebben, gebruiken we MDX. [MDX](https://mdxjs.com) is een combinatie tussen JavaScript met React-componenten en Markdown. Een heel beperkt aantal pagina's maken we met Astro, als ze complex zijn en niet herbruikbaar hoeven te zijn.

De documentatie kun je vinden in deze mappen:

- `docs/`: deze informatie is publiek beschikbaar in een npm package. Je kunt die naam van deze npm-package gebruiken om te importeren, vanuit `@nl-design-system-unstable/documentation`. Als je een `.md` of `.mdx` bestand maakt, dan wordt die automatisch opgenomen in de website, tenzij je de filename begint met een underscore. Dat noemen we intern "Markdown partials": `_my-markdown-partial.md`. Maak je een nieuwe folder direct onder `docs/`, zorg dan dat deze ook opgenomen wordt in `content.config.ts`.
- `apps/nldesignsystem.nl/src/pages/`: hier staan bijzondere pagina's, zoals de homepage en de [contrast ratio checker](http://nldesignsystem.nl/contrast/).

### Documentatie-pagina toevoegen

Als je een nieuwe pagina wilt toevoegen dan kun je een Markdown of MDX-bestand aanmaken in `docs/`. In principe is de URL-structuur van de website hetzelfde als de mappenstructuur. Bijvoorbeeld, een pagina op `https://nldesignsystem.nl/wcag/` staat in `docs/wcag/`.

Je kunt de automatische URL aanpassen naar een zelf gekozen URL, via de Markdown frontmatter. Bijvoorbeeld, met de volgende code komt `docs/componenten/button/index.mdx` terecht op `https://nldesignsystem.nl/button`:

```mdx
---
title: Button
slug: /button
---

# Button
```

### Documentatie hergebruiken

Je kunt Markdown partials uit `docs/` importeren zoals hieronder:

```mdx
import MyMarkdownPartial from "@nl-design-system-unstable/documentation/wcag/_my-markdown-partial.md";

# Documentatie pagina

...tekst over een specifiek onderwerp...

<MyMarkdownPartial />
```

### HTML gebruiken in Markdown

Als je in MDX-bestanden HTML combineert met tekst, dan combineer je Markdown met HTML, en dat leidt regelmatig tot ongewenste situaties. Bijvoorbeeld: Markdown tekst die op een eigen regel staat, wordt in een `<p>...</p>` element gezet. Dat leidt tot ongewenste HTML:

<!-- use `text` to avoid Prettier formatting -->

```text
...meld daarom aan voor de nieuwsbrief!

<Button>
   My button text
</Button>
```

Bovenstaande code heeft ongewenste HTML als resultaat:

```html
<p>...meld daarom aan voor de nieuwsbrief!</p>

<button class="example-button">
  <p>My button text</p>
</button>
```

Je kunt de ongewenste HTML op meerdere manieren voorkomen. Optie 1: gebruik JSX voor tekst:

```mdx
<Button>{"My button text"}</Button>
```

Optie 2: markeer het hele blok als JSX:

```mdx
{<Button>My button text</Button>}
```

### OpenGraph image toevoegen aan een pagina

De Astro omgeving biedt de mogelijkheid om per pagina een OpenGraph image toe te voegen.
Wanneer een pagina gedeeld wordt via Slack of sociale media, zal deze afbeelding gebruikt worden als ondersteunende visual.

De aangeraden afmeting van een OpenGraph image is 1200x630.

#### Uploaden van de afbeelding

Begin met het uploaden van de afbeelding op de `assets` branch. Afbeeldingen en video's maken een git repository erg zwaar,
daarom hebben we ervoor gekozen om alle afbeeldingen op een aparte branch te verzamelen.

In de [README](https://github.com/nl-design-system/documentatie/tree/assets?tab=readme-ov-file#assets-branch-voor-nl-design-system-documentatie) van de `assets` branch staat uitgelegd hoe je afbeeldingen kunt uploaden.

#### Toevoegen van de afbeelding als OpenGraph image

Na het uploaden van de afbeelding krijg je een URL in de vorm:
`https://raw.githubusercontent.com/nl-design-system/documentatie/assets/<naam-van-het-plaatje>`.

Voeg vervolgens twee keys toe aan de frontmatter van de pagina:

```yml
image: https://raw.githubusercontent.com/nl-design-system/documentatie/assets/<naam-van-het-plaatje>
image_alt: Beschrijving van het plaatje
```

- `image`: de volledige URL van de afbeelding.
- `image_alt`: de alternatieve tekst van de afbeelding.

#### Controleren of de afbeelding correct wordt gebruikt

Nadat de afbeelding is geüpload en aan de frontmatter is toegevoegd, kun je controleren of de afbeelding goed wordt weergegeven als OpenGraph image.

1. Open de preview URL van de PR (voor Astro is dit het `documentatie-next` project).
2. Navigeer naar de betreffende pagina en kopieer de URL.
3. Ga naar [opengraph.xyz](https://opengraph.xyz) en plak daar de URL.

In het overzicht dat volgt zie je een voorbeeld van de afbeelding.
