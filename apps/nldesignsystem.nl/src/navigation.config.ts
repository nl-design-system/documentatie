import {
  navigationRoot,
  navigationItem as _navigationItem,
  navigationGroup as _navigationGroup,
  type NavigationItemInput,
  type NavigationGroupOptions,
} from '@nl-design-system-community/documentation-index/src/navigation/index.ts';
import { getAllCollections } from './content.config.ts';

const entries = await getAllCollections();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const navigationItem = (input: NavigationItemInput) => _navigationItem(entries as unknown as any, input);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const navigationGroup = (options: NavigationGroupOptions) => _navigationGroup(entries as unknown as any, options);

export const navigation = navigationRoot(
  navigationGroup({
    index: navigationItem({ href: '/', label: 'Home' }),
    items: [
      navigationGroup({ filePath: 'docs/introductie', label: 'Introductie' }),
      navigationGroup({
        index: navigationItem('docs/handboek/index.mdx'),
        items: [
          navigationItem('docs/handboek/componenten-vinden.mdx'),
          navigationItem('docs/handboek/templates-vinden.mdx'),
          navigationGroup({
            index: navigationItem('docs/handboek/bijdragen/index.mdx'),
            items: [
              navigationGroup({
                filePath: 'docs/handboek/bijdragen/componenten',
              }),
              navigationGroup({
                filePath: 'docs/handboek/bijdragen/templates',
              }),
            ],
            label: 'Bijdragen',
          }),
          navigationGroup({ filePath: 'docs/handboek/huisstijl-vastleggen' }),
          navigationGroup({ filePath: 'docs/handboek/designer', label: 'Voor designers' }),
          navigationGroup({ filePath: 'docs/handboek/developer', label: 'Voor developers' }),
          navigationGroup({ filePath: 'docs/handboek/organisatie', label: 'Voor organisaties' }),
          navigationGroup({ filePath: 'docs/handboek/kernteam', label: 'Voor het kernteam' }),
          navigationGroup({ filePath: 'docs/baseline' }),
        ],
        label: 'Handboek',
      }),
      navigationGroup({
        index: navigationItem('docs/richtlijnen/index.mdx'),
        items: [
          navigationGroup({ filePath: 'docs/richtlijnen/stijl' }),
          navigationGroup({ filePath: 'docs/richtlijnen/content' }),
          navigationGroup({ filePath: 'docs/richtlijnen/formulieren' }),
          navigationGroup({ filePath: 'docs/wcag' }),
          navigationItem('docs/CHANGELOG.md'),
        ],
      }),
      navigationGroup({ filePath: 'docs/componenten' }),
      navigationGroup({ filePath: 'docs/voorbeelden' }),
      navigationGroup({
        index: navigationItem('docs/community/index.json'),
        items: [
          navigationItem('docs/community/sluit-je-aan.mdx'),
          navigationItem('docs/community/wie-doet-mee.mdx'),
          navigationItem('docs/community/community-sprints/index.mdx'),
          navigationGroup({ filePath: 'docs/community/community-sprints/mijn-services-community' }),
          navigationGroup({ filePath: 'docs/community/community-sprints/rijkshuisstijl-community' }),
          navigationGroup({ filePath: 'docs/community/expertteam-digitale-toegankelijkheid' }),
          navigationGroup({
            filePath: 'docs/community/events',
            ignoredFiles: ['design-systems-week'],
            label: 'Bijeenkomsten',
          }),
          navigationGroup({
            index: navigationItem('docs/community/events/design-systems-week/index.mdx'),
            items: [
              navigationItem('docs/community/events/design-systems-week/programma.mdx'),
              navigationItem('docs/community/events/design-systems-week/tijdschema.mdx'),
              navigationGroup({
                index: navigationItem('docs/community/events/design-systems-week/en/index.mdx'),
                items: [
                  navigationItem('docs/community/events/design-systems-week/en/program.mdx'),
                  navigationItem('docs/community/events/design-systems-week/en/timetable.mdx'),
                  navigationGroup({
                    filePath: 'docs/community/events/design-systems-week/en/previous-editions',
                    lang: 'en',
                  }),
                ],
                label: 'English',
              }),
              navigationGroup({
                filePath: 'docs/community/events/design-systems-week/eerdere-edities',
              }),
            ],
          }),
          navigationItem('docs/community/design-systems.mdx'),
          navigationItem('docs/community/global-design-system.mdx'),
          navigationItem('docs/community/belangenorganisaties/aanmelden.mdx'),
          navigationItem('docs/community/slack.mdx'),
        ],
        label: 'Community',
      }),
    ],
  }),
);
