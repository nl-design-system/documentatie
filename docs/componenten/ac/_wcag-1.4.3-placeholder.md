<!-- @license CC0-1.0 -->

De contrastverhouding van de tekstkleur met de achtergrondkleur is hoog genoeg. Minimale contrastverhoudingen:

- 4,5:1 contrast voor normale tekst.
- 3:1 contrast voor grotere letters (vanaf 24 pixels).
- 3:1 contrast voor vette letters (vet en groter of gelijk aan 19 pixels).

Let op: in Firefox is het contrast van de Placeholder vaak onvoldoende, doordat in deze browser de placeholder-tekst half-doorzichtig is ingesteld met `opacity`. Stel daarom de placeholder altijd expliciet in op 100% opacity, zodat ook in Firefox het contrast voldoende is:

```css
::placeholder {
  opacity: 100%;
}
```

Hogere verhoudingen mogen natuurlijk altijd. Met de [Contrast checker](/contrast/) kun je controleren of je gekozen kleuren voldoen. Denk erom dat dit moet gelden voor alle achtergrondkleuren waarop de tekst geplaatst kan worden. Het kan dus zijn dat je meerdere checks moet doen.

NL Design System richtlijnen:

- [Zorg voor voldoende kleurcontrast voor tekst tegen de achtergrond](/richtlijnen/stijl/kleuren/contrast-tekst/)
- [Geef tekst voldoende kleurcontrast](/richtlijnen/formulieren/visueel-ontwerp/tekst-goed-zichtbaar/)
- [Gebruik van kleur in tekst](/richtlijnen/content/tekstopmaak/kleurgebruik-in-tekst/)
