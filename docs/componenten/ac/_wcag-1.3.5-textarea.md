<!-- @license CC0-1.0 -->

Help bezoekers met het invullen van persoonlijke gegevens door gebruik te maken van het `autocomplete`-attribuut. Voor de Text Area component is dit vooral relevant voor gegevens die meerdere regels nodig hebben.

Voorbeeld:

```html
<label for="address">Adres</label>
<p id="description-name">Geef je volledige adres op: Straatnaam, huisnummer, postcode en woonplaats.</p>
<textarea id="name" aria-describedby="description-name" autocomplete="street-address"></textarea>
```

In de HTML specificatie vind je de volledige [lijst van mogelijke autocomplete-waarden](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofilling-form-controls:-the-autocomplete-attribute.)

Gebruik altijd een `autocomplete`-attribuut wanneer je persoonlijke informatie van bezoekers uitvraagt waar een geschikte autocomplete-waarde voor bestaat. Dit helpt browsers de juiste gegevens aan de bezoeker voor te stellen.

NL Design System richtlijnen:

- [Toegankelijke formulieren](/richtlijnen/formulieren/)
