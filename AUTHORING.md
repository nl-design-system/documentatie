# Content schrijven voor nldesignsystem.nl

Deze handleiding is voor kernteamleden die content schrijven of aanpassen. Zorg ervoor dat je de website lokaal kunt draaien met `pnpm run dev`. Werkt dat niet kijk dan in de [README](README.md).

Voor de toon, taal en opbouw van teksten gebruiken we de [schrijfwijzer](./docs/handboek/kernteam/schrijfwijzer/index.mdx). Deze handleiding gaat over de techniek: waar bestanden staan en hoe de website ze verwerkt.

## Waar staan pagina's?

Alle content staat in de map `docs/`. Elk `.md`- of `.mdx`-bestand is een pagina, met een paar uitzonderingen:

- Bestanden en mappen die beginnen met een underscore (`_`) worden geen pagina. Dit zijn "partials": stukken tekst die in een andere pagina's hergebruikt worden. Bijvoorbeeld `docs/componenten/button/_usage.md`.
- In `apps/nldesignsystem.nl/src/content.config.ts` staat geconfigureerd welke mappen onder `docs/` gebouwd worden. Wil je een nieuwe map toevoegen, vraag dan een developer om deze in `content.config.ts` op te nemen.

### Van bestand naar URL

De URL volgt de mappenstructuur in `docs/`, met deze aanpassingen:

- `.md` en `.mdx` vallen weg: `docs/introductie/estafettemodel.mdx` -> `/introductie/estafettemodel/`
- `index` valt weg: `docs/handboek/index.mdx` -> `/handboek/`
- Een nummer aan het begin van een map- of bestandsnaam valt weg: `docs/handboek/02-mijn-map/01-mijn-pagina.mdx` -> `/handboek/mijn-map/mijn-pagina/`
- `slug` die begint met `/` vervangt de hele URL: `docs/footer/colofon.mdx` met `slug: /colofon` -> `/colofon/`
- `slug` zonder `/` vervangt alleen het laatste deel: `docs/wcag/2.5.08.mdx` met `slug: 2.5.8` -> `/wcag/2.5.8/`

Met het nummer aan het begin (`01-`, `02-`) bepaal je de volgorde in de navigatie (zie "Hoofd- en SideBar navigatie instellen").

### Het bestand bij een pagina vinden

Omdat `slug` de URL kan veranderen, kun je niet altijd vanuit de URL het pad raden. Zoek dan in je editor in de map `docs/` op het laatste deel van de URL. Voor `https://nldesignsystem.nl/colofon/` zoek je op `slug: /colofon`.

## Hoofd- en SideBar navigatie instellen

In [`./packages/documentation-index/src/navigation`](./packages/documentation-index/src/navigation) vind je de navigatie module. In deze module wordt de site navigatie bij gehouden.
De file [`./apps/nldesignsystem.nl/src/navigation.config.ts`](./apps/nldesignsystem.nl/src/navigation.config.ts) is de configuratie file van de navigatie. Het toevoegen / aanpassen van items in het hoofdmenu en sidenavigation gebeurd in deze file. De technische details staan uitgelegd in de [`README.md`](./packages/documentation-index/src/navigation/README.md) van de navigatie module, maar hier volgt een korte samenvatting.

De configuratie file zorgt voor een boomstructuur (de `navigationRoot`) waar alle pagina's onder vallen. Een navigatie element kan een enkele link naar een pagina zijn (`navigationItem`) of een groep van elementen (`navigationGroup`).

### `navigationItem`

Een `navigationItem` is een link naar een pagina (intern of extern). De makkelijkste manier om aan te geven naar welke pagina gelinkt wordt is door de `.mdx` of `.md` mee te geven:

```js
navigationItem("docs/handboek/index.mdx");
```

De module zoekt zelf de pagina titel en url op.

Mocht je een `navigationItem` willen maken waar geen markdown file voor is, kan er een object mee gegeven worden:

```js
navigationItem({ href: "/", label: "Home" });
```

### `navigationGroup`

Een `navigationGroup` maakt navigatie item met subitems. De subitems kunnen `navigationItem`s of andere `navigationGroup`s zijn. De makkelijkste manier is om naar een folder aan markdown files te verwijzen:

```js
navigationGroup({ filePath: "docs/handboek/huisstijl-vastleggen" });
```

De module zal alle markdown bestanden in de de `huisstijl-vastleggen/` folder als navigatie elementen toevoegen.

Mocht je meer flexibiliteit zoeken, kun je het configuratie object aanpassen:

```js
navigationGroup({
  index: navigationItem(`pad/naar/een/index.mdx`),
  items: [navigationItem("pad/naar/het/eerste/item.mdx"), navigationGroup("pad/naar/een/groep")],
  label: "Het label van deze groep",
});
```

### Volgorde van items in een groep

De volgorde van de items in een groep wordt op de volgende manier bepaald.
Wordt er een `items` lijst mee gegeven in de `navigationGroup`? Dan is dat de volgorde. Zo niet, dan gelden deze regels:

1. Eerst worden alle files alfabetisch gesorteerd op bestandsnaam.
2. Als er files een `navigation_order` in de frontmatter hebben staan, worden die items uit de lijst gehaald en opnieuw met de aangegeven index terug gezet

### De label van een element

De label van een navigatie element komt uit de frontmatter van de file. Voor een `navigationGroup` wordt gekeken naar de `index` file van de groep. Er zijn een aantal frontmatter velden waar naar gekeken wordt. De eerste die gevonden is wordt gebruikt:

1. `sidebar_label`
2. `title_sm`
3. `title`

In een `navigationItem` of `navigationGroup` kan dit overschreven worden.

### De groeps pagina

Als er op de groep item geklikt wordt, opent de groeps overzichtspagina. Dat is de `index.mdx` file binnen een folder. Mocht een folder geen `index.mdx` file hebben, kan een `index.json` file gebruikt worden met daarin de `title` en `description`. Er zal dan een pagina gegenereerd worden als overzichts pagina.

## Frontmatter velden

Dit zijn de frontmatter velden die beschikbaar zijn:

- `title` (verplicht): De pagina titel. Zichtbaar op de pagina en in het `<title>` element
- `title_sm`: Een korte pagina titel voor als de `title` te lang is voor SEO doeleinden en side navigation. Max 71 karakters.
- `description`: Een beschrijving van de pagina voor SEO doeleinden. Wordt getoond op component pagina's en in een `DocCardList`.
- `lead`: De lead paragraph onder de pagina titel. Op component pagina's wordt de `description` gebruikt in plaats van `lead`.
- `keywords`: Een lijst van keywords voor SEO doeleinden.
- `slug`: De slug van de pagina. Zie "Waar staan pagina's?" voor voorbeelden.
- `navigation_order`: De positie van deze pagina in de eigen groep in de sidebar.
- `sidebar_label`: Dit overschrijft de gegenereerde label van deze pagina in de sidebar. Gebruik spaarzaam.
- `unlisted`: Verbergt de pagina uit navigatie en sitemap en vraagt zoekmachines de pagina niet te indexeren. De pagina is wel bereikbaar via de URL.
- `image`: De OpenGraph image
- `image_alt`: De alternatieve tekst van de OpenGraph image
- `lang`: De taal van de pagina (`nl` of `en`), standaard `nl`.
- `translations`: een lijst van vertaalde pagina's. Beide pagina's moeten elkaar opnemen.
- `page_layout`: Welke layout wordt er voor deze pagina gebruikt (`overview` of `detail`). Standaard `detail`. `overview` heeft geen table of content naast de tekst.
- `issue_number` (verplicht - componenten pagina's): Aan welk GitHub issue is dit component gelinkt.
- `conformance_level` (WCAG pagina's): Wat is het WCAG level zoals "Niveau AA"

## Schrijven in Markdown en MDX

Naast standaard Markdown zijn er nog een aantal features te gebruiken

### Admonitions

Een kader met extra informatie. Voorbeeld:

```markdown
:::tip[Naam van de tip]
De tip tekst
:::
```

Er zijn een aantal variaties: `note`, `info`, `tip`, `caution`, `warning`, `danger`. Elk met een eigen achtergrond kleur.

Optioneel kan er een titel aan het kader gegeven worden dmv `[]`.

### `<DocCardList/>`

Toont een card voor elke pagina in de zelfde `navigationGroup`. Wordt gebruikt om overzichts pagina's mee te maken zoals [`./docs/introductie/index.mdx`](./docs/introductie/index.mdx).

De `DocCardList` hoeft niet geïmporteerd te worden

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

### Links

Als je wil linken naar een pagina, gebruik dan de url, niet een interne link naar een Markdown file. Een trailing slash wordt automatisch toegevoegd, maar voor de volledigheid is het beter om deze in de link op te nemen.
