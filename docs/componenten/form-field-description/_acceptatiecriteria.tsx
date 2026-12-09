import Wcag131FormFieldDescription from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.3.1-description.md';
import Wcag132FormFieldDescription from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.3.2-description.md';
import Wcag1410 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.10.md';
import Wcag1412 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.12.md';
import Wcag143 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.3.md';
import Wcag144 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.4.md';
import Wcag211NI from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-2.1.1-noninteractives.md';
import Wcag243NI from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-2.4.3-noninteractives.md';
import Wcag312 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-3.1.2.md';
import Wcag131NLDSFormFieldDescription from '@nl-design-system-unstable/documentation/componenten/ac/NLDS/_wcag-1.3.1-nlds-description.md';
import Wcag211NLDSNI from '@nl-design-system-unstable/documentation/componenten/ac/NLDS/_wcag-2.1.1-nlds-noninteractives.md';
import Wcag243NLDSNI from '@nl-design-system-unstable/documentation/componenten/ac/NLDS/_wcag-2.4.3-nlds-noninteractives.md';
import Wcag133 from '@nl-design-system-unstable/documentation/wcag/summaries/_1.3.3-summary.md';
import Wcag141 from '@nl-design-system-unstable/documentation/wcag/summaries/_1.4.1-summary.md';

export default [
  {
    id: '377816a3-3bd8-4973-ba0a-85a3a9a1fca0',
    component: Wcag131FormFieldDescription,
    context: ['usage'],
    sc: '1.3.1',
    status: '',
    tags: ['developer'],
    title: 'De Form Field Description is gekoppeld aan het bijbehorende element voor formulierinvoer.',
  },
  {
    id: '1a9edae4-c716-41ae-a456-7eb94d6c9e83',
    component: Wcag132FormFieldDescription,
    context: ['usage'],
    sc: '1.3.2',
    status: '',
    tags: ['designer', 'developer'],
    title: 'De Form Field Description staat op een logische plek.',
  },
  {
    id: '5c004bbb-66c4-46ea-932d-d1a568f2d872',
    component: Wcag133,
    context: ['usage'],
    sc: '1.3.3',
    status: '',
    tags: ['designer', 'contentmaker'],
    title: 'Instructies in de Form Field Description zijn op een inclusieve manier beschreven.',
  },
  {
    id: '970e2771-8e8c-455d-b7d3-dba2136b58a6',
    component: Wcag141,
    context: ['usage'],
    sc: '1.4.1',
    status: '',
    tags: ['designer', 'contentmaker'],
    title:
      'De kleur van de Form Field Description geeft geen informatie die niet ook op minimaal 1 andere manier wordt gegeven.',
  },
  {
    id: 'afdf1dad-b5d6-4ceb-a8e0-4625b5d9ddd2',
    component: Wcag143,
    context: ['usage'],
    sc: '1.4.3',
    status: '',
    tags: ['designer'],
    title: 'De tekst in de Form Field Description heeft een contrastratio van minimaal 4,5:1 met de achtergrondkleur.',
  },
  {
    id: '5538d899-4b37-4994-9a58-e879bc2f4d96',
    component: Wcag144,
    context: ['usage'],
    sc: '1.4.4',
    status: '',
    tags: ['developer'],
    title: 'Als je de tekst van de Form Field Description vergroot tot 200% blijft deze in zijn geheel zichtbaar.',
  },
  {
    id: '501a29fa-6f26-4ba6-9f65-fd2805056a3e',
    component: Wcag1410,
    context: ['usage'],
    sc: '1.4.10',
    status: '',
    tags: ['developer', 'designer'],
    title:
      'De bezoeker kan de Form Field Description tot 400% vergroten zonder verlies van functionaliteit of informatie.',
  },
  {
    id: 'b443377e-8391-47e8-93e3-1609edb5a5a4',
    component: Wcag211NI,
    context: ['usage'],
    sc: '2.1.1',
    status: '',
    tags: ['developer'],
    title: 'De Form Field Description is niet bereikbaar en bedienbaar met het toetsenbord.',
  },
  {
    id: '714ae310-075a-4bfc-a849-15336ed21b05',
    component: Wcag243NI,
    context: ['usage'],
    sc: '2.4.3',
    status: '',
    tags: ['developer'],
    title: 'De Form Field Description komt niet voor in de normale focusvolgorde van de pagina.',
  },
  {
    id: '8cceca7c-6dbe-4295-8bf2-27f6a1158741',
    component: Wcag312,
    context: ['usage'],
    sc: '3.1.2',
    status: '',
    tags: ['developer'],
    title:
      'Als de Form Field Description in een andere taal is dan de taal van de pagina, dan heeft het een lang-attribuut met de juiste taalcode.',
  },
];

export const component = [
  {
    id: '98f9decb-51e8-4603-a42d-b3373d56d28f',
    component: Wcag131NLDSFormFieldDescription,
    context: ['component'],
    sc: '1.3.1',
    status: '',
    tags: ['developer'],
    title: 'De Form Field Description kan aan een element voor formulierinvoer gekoppeld worden.',
  },
  {
    id: '9f34c100-05a5-4424-a902-99c16d04eec4',
    component: Wcag1412,
    context: ['component'],
    sc: '1.4.12',
    status: '',
    tags: ['developer'],
    title: 'Tekst in de Form Field Description blijft leesbaar wanneer de tekstafstand vergroot wordt. ',
  },
  {
    id: '972859ae-1f02-4ba1-9240-cc5e4d88b009',
    component: Wcag211NLDSNI,
    context: ['component'],
    sc: '2.1.1',
    status: '',
    tags: ['developer'],
    title: 'De Form Field Description is standaard niet bereikbaar en bedienbaar met het toetsenbord.',
  },
  {
    id: '4638bcd8-8a55-4549-96a8-eb0da762d629',
    component: Wcag243NLDSNI,
    context: ['component'],
    sc: '2.4.3',
    status: '',
    tags: ['developer'],
    title: 'De Form Field Description komt standaard niet voor in de focusvolgorde van de pagina.',
  },
];
