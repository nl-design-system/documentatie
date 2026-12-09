import Wcag131Lists from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.3.1-lists.md';
import Wcag1410Ordered from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.10-ordered.md';
import Wcag1412 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.12.md';
import Wcag143 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.3.md';
import Wcag144 from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-1.4.4.md';
import Wcag211NI from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-2.1.1-noninteractives.md';
import Wcag243NI from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-2.4.3-noninteractives.md';
import Wcag312Lists from '@nl-design-system-unstable/documentation/componenten/ac/_wcag-3.1.2-lists.md';
import Wcag131NLDSOrdered from '@nl-design-system-unstable/documentation/componenten/ac/NLDS/_wcag-1.3.1-nlds-ordered.md';
import Wcag211NLDSNI from '@nl-design-system-unstable/documentation/componenten/ac/NLDS/_wcag-2.1.1-nlds-noninteractives.md';
import Wcag243NLDSNI from '@nl-design-system-unstable/documentation/componenten/ac/NLDS/_wcag-2.4.3-nlds-noninteractives.md';

export default [
  {
    id: '9addef5f-392c-4c38-83b9-5da8636e8a3a',
    component: Wcag131Lists,
    context: ['usage'],
    sc: '1.3.1',
    status: '',
    tags: ['developer'],
    title: 'De Ordered List bestaat uit een list met list-items.',
  },
  {
    id: '7b64f9c9-0b72-4c7f-bb60-6d32c3538be6',
    component: Wcag143,
    context: ['usage'],
    sc: '1.4.3',
    status: '',
    tags: ['designer'],
    title:
      'De tekst en de tekstuele markers in de Ordered List hebben een contrastratio van minimaal 4,5:1 met de achtergrondkleur.',
  },
  {
    id: '3352a56a-2b68-49d9-8638-b4cd5fc4eecc',
    component: Wcag1410Ordered,
    context: ['usage'],
    sc: '1.4.10',
    status: '',
    tags: ['developer', 'designer'],
    title: 'Als de bezoeker de Ordered List tot 400% vergroot, blijft alle tekst zichtbaar en leesbaar.',
  },
  {
    id: '974b4c67-3d3a-468a-b6aa-aaacfd7a09af',
    component: Wcag211NI,
    context: ['usage'],
    sc: '2.1.1',
    status: '',
    tags: ['developer'],
    title: 'De Ordered List is niet bereikbaar en bedienbaar met het toetsenbord.',
  },
  {
    id: 'cf1e4188-6212-4a1e-9a5b-01c6a97a6055',
    component: Wcag243NI,
    context: ['usage'],
    sc: '2.4.3',
    status: '',
    tags: ['developer'],
    title: 'De Ordered List komt niet voor in de normale focusvolgorde van de pagina.',
  },
  {
    id: '2a409ac6-531b-4d71-82cd-2b82a85b63b8',
    component: Wcag312Lists,
    context: ['usage'],
    sc: '3.1.2',
    status: '',
    tags: ['developer'],
    title: 'Als de tekst in de Ordered List in een andere is dan de taal van de pagina, is dat duidelijk aangegeven.',
  },
  {
    id: 'c5cb6c6c-c421-478e-ba86-120b5343c7d6',
    component: Wcag131NLDSOrdered,
    context: ['component'],
    sc: '1.3.1',
    status: '',
    tags: ['developer'],
    title: 'De Ordered List is herkenbaar als geordende lijst voor hulpsoftware.',
  },
  {
    id: '44ad3f62-22a2-4620-ad81-850114a7eaab',
    component: Wcag144,
    context: ['component'],
    sc: '1.4.4',
    status: '',
    tags: ['developer'],
    title: 'Als je de tekst van de Ordered List vergroot tot 200% blijft deze in zijn geheel zichtbaar.',
  },
  {
    id: '29f4e8d3-5b4c-40d1-9543-1bdf515469c3',
    component: Wcag1412,
    context: ['component'],
    sc: '1.4.12',
    status: '',
    tags: ['developer'],
    title: 'Tekst in de Ordered List blijft leesbaar wanneer de tekstafstand vergroot wordt. ',
  },
  {
    id: 'bce97b91-f220-4089-9b8b-3041aff96a62',
    component: Wcag211NLDSNI,
    context: ['component'],
    sc: '2.1.1',
    status: '',
    tags: ['developer'],
    title: 'De Ordered List is standaard niet bereikbaar en bedienbaar met het toetsenbord.',
  },
  {
    id: '13274885-a0b9-44f0-a800-500a4aecd242',
    component: Wcag243NLDSNI,
    context: ['component'],
    sc: '2.4.3',
    status: '',
    tags: ['developer'],
    title: 'De Ordered List komt standaard niet voor in de focusvolgorde van de pagina.',
  },
];
