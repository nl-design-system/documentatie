import { DataBadge } from '@nl-design-system-candidate/data-badge-react';
import { BadgeList, Checkbox, Fieldset, FormField, FormLabel } from '@utrecht/component-library-react';
import clsx from 'clsx';
import * as React from 'react';
import { useId, useState } from 'react';
import { Accordion, AccordionSection } from '../accordion/accordion.tsx';
import { Button } from '../button/button.tsx';
import { Heading, type HeadingProps } from '../heading/heading.tsx';
import { Link } from '../link/link.tsx';
import { Paragraph } from '../paragraph/paragraph.tsx';
import { successCriteriaMap } from './wcag22.ts';

const isSuccessCriterium = (str: string) => /^[0-9]+\.[0-9]+\.[0-9]+$/.test(str);

/**
 * ChecklistItemProps defines expected variables for the item to test.
 *
 * title: H4 heading: A test to perform on a component.
 * sc: related succescriterium, not required.
 * component: the snippet with the description of the test.
 */
export interface ChecklistItemProps {
  headingLevel: HeadingProps['level'];
  title: string;
  sc?: string;
  component: string;
  tags: string[];
  disabled?: boolean;
}

/**
 * Defines the variables for the kind of test.
 *
 * testCategory: the kind of test to list in the details/summary, displayed as H3 for this list.
 * items: the test items.
 */
export interface ChecklistProps {
  headingLevel: HeadingProps['level'];
  filtering?: boolean;
  children: React.ReactElement<ChecklistItemProps>[];
}

/**
 * CriteriaListItem generates the test item.
 *
 * sc is optional.
 *
 */
export const ChecklistItem = ({ children, disabled, sc, tags, title }: React.PropsWithChildren<ChecklistItemProps>) => {
  const labelId = useId();

  const badgeTags = [...tags];

  if (sc) {
    badgeTags.push(sc);

    const data = successCriteriaMap.get(sc);

    if (data?.conformance) {
      badgeTags.push(`Niveau ${data.conformance}`);
    }
  }
  const notApplicable = {
    '1.1.1':
      'Dit component element heeft geen onderdelen die informatie geven zonder gebruik te maken van zichtbare tekst.',
    '1.2.1': 'Dit component bevat geen audio en geen video.',
    '1.2.2': 'Dit component bevat geen video.',
    '1.2.3': 'Dit component bevat geen audio en geen video.',
    '1.2.4': 'Dit component bevat geen audio en geen video.',
    '1.2.5': 'Dit component bevat geen video.',
    '1.2.6': 'Dit component bevat geen audio en geen video.',
    '1.2.7': 'Dit component bevat geen audio en geen video.',
    '1.2.8': 'Dit component bevat geen audio en geen video.',
    '1.2.9': 'Dit component bevat geen audio.',
    '1.3.1': 'TODO',
    '1.3.2': 'TODO',
    '1.3.3': 'TODO',
    '1.3.4': 'TODO',
    '1.3.5': 'TODO',
    '1.3.6': 'Dit component is niet een UI-component, icoon of regio op de pagina met een specifiek doel.',
    '1.4.1': 'TODO',
    '1.4.11': 'TODO',
    '1.4.12': 'TODO',
    '1.4.13': 'TODO',
    '1.4.2': 'Dit component bevat geen audio.',
    '1.4.5': 'TODO',
    '1.4.6': 'TODO',
    '1.4.7': 'Dit component bevat geen audio.',
    '1.4.8': 'TODO',
    '1.4.9': 'TODO',
    '2.1.1': 'TODO',
    '2.1.2': 'TODO',
    '2.1.3': 'TODO',
    '2.1.4': 'TODO',
    '2.2.1': 'TODO',
    '2.2.2': 'TODO',

    '2.2.3': 'TODO',
    '2.2.4': 'TODO',
    '2.2.5': 'TODO',
    '2.2.6': 'TODO',
    '2.3.1': 'Dit component veroorzaakt geen flitsen.',
    '2.3.2': 'Dit component veroorzaakt geen flitsen.',
    '2.3.3': 'Dit component heeft geen animatie.',
    '2.4.1': "Dit component wordt normaalgesproken niet herhaald op meerdere pagina's.",
    '2.4.10': 'TODO',
    '2.4.11': 'Dit component is niet focusbaar.',
    '2.4.12': 'Dit component is niet focusbaar.',
    '2.4.13': 'Dit component is niet focusbaar.',
    '2.4.2': 'TODO',
    '2.4.3': 'TODO',
    '2.4.4': 'Dit component is niet een link, en bevat zelf geen onderdelen die een link zijn.',
    '2.4.5': 'TODO',
    '2.4.6': 'TODO',
    '2.4.7': 'Dit component is niet focusbaar.',
    '2.4.8': 'TODO',
    '2.4.9': 'TODO',
    '2.5.1': 'TODO',
    '2.5.2': 'TODO',
    '2.5.3': 'Dit component is geen UI-component.',
    '2.5.4': 'Dit component reageert niet op de bewegingen die het apparaat van de gebruiker maakt.',
    '2.5.5': 'TODO',
    '2.5.6': 'Dit component is niet bedoeld om informatie in te voeren.',
    '2.5.7': 'TODO',
    '2.5.8': 'Dit component bevat geen aanwijzbare onderdelen.',
    '3.2.1': 'Dit component is niet focusbaar.',
    '3.2.2': 'Dit component is niet een interactief UI-component.',
    '3.2.3': 'Dit component is niet navigatie-component.',
    '3.2.4': 'TODO',
    '3.2.5':
      'Dit component veroorzaakt geen context-veranderingen, zoals verplaatsen van focus of het aanpassen van de inhoud waardoor de betekenis van de pagina verandert.',
    '3.2.6': 'Consistente hulp aanbieden kan alleen beoordeeld worden op pagina-niveau, niet op component-niveau.',
    '3.3.1': 'Dit component is niet bedoeld om informatie in te voeren of om acties uit te voeren.',
    '3.3.2': 'Dit component is niet bedoeld om informatie in te voeren of om acties uit te voeren.',
    '3.3.3':
      'Dit component is niet bedoeld om informatie in te voeren of om acties uit te voeren, of er is geen mogelijkheid een fout te veroorzaken.',
    '3.3.5': 'Dit component is niet bedoeld om informatie in te voeren of om acties uit te voeren.',
    '3.3.6': 'Dit component is niet bedoeld om informatie in te voeren.',
    '3.3.7': 'Dit component is niet bedoeld om informatie in te voeren.',
    '3.3.8': 'Dit component wordt niet gebruikt bij inloggen om informatie in te voeren of acties uit te voeren.',
    '3.3.9': 'Dit component wordt niet gebruikt bij inloggen om informatie in te voeren of acties uit te voeren.',
    '4.1.2': 'Het is component is geen UI-component.',
    '4.1.3':
      'Dit component bevat normaalgesproken geen informatie die live aangepast wordt, om informatie te geven over de voortang of uitkomst van een actie of proces.',
  };
  const notTested = {
    '3.1.5':
      'Het is niet standaard een doel om teksten te schrijven die begrijpelijk zijn voor lezers met minder dan de eerste 10 jaar onderwijs hebben gevolgd.',
    '4.1.1':
      'Dit component is gemaakt met HTML, en HTML-documenten voldoen altijd aan dit succescriterium. Let op: componenten moeten wel gemaakt zijn dat ze zonder verlies van informatie geserialized kunenn worden naar HTML, en daarna weer geparsed kunnen worden. Bijvoorbeeld: component.parentNode.innerHTML = component.outerHTML;',
  };

  let disabledDesc = null;
  if (disabled && notApplicable[sc]) {
    disabledDesc = <p>{notApplicable[sc]}</p>;
  }
  if (disabled && notTested[sc]) {
    disabledDesc = <p>{notTested[sc]}</p>;
  }
  return (
    <div
      role="listitem"
      data-tags={tags.join(',')}
      className={clsx(
        'ma-new-checklist__item',
        tags.map((tag) => `ma-new-checklist__item--${tag}`),
      )}
      style={disabled ? { opacity: 0.5 } : undefined}
    >
      <AccordionSection
        label={
          <span className="ma-new-checklist__title" id={labelId}>
            {badgeTags.filter(isSuccessCriterium).map((tag) => (
              <DataBadge key={tag}>{tag}</DataBadge>
            ))}
            {title}
          </span>
        }
      >
        <div className="ma-new-checklist__content ma-flow">
          {children && <div className="ma-flow">{children}</div>}
          {disabledDesc}
          <BadgeList className="ma-new-checklist__badge-list">
            {badgeTags.map((tag, index) => {
              let badge = <DataBadge key={index}>{tag}</DataBadge>;

              const data = isSuccessCriterium(tag) ? successCriteriaMap.get(tag) : undefined;

              if (data) {
                badge = (
                  <Link
                    key={index}
                    href={`/wcag/${tag}`}
                    aria-label={`WCAG ${tag} ${data?.nl.title}`}
                    style={{ lineHeight: 1 }}
                  >
                    <DataBadge>{`WCAG ${tag}`}</DataBadge>
                  </Link>
                );
              }
              return badge;
            })}
          </BadgeList>
        </div>
      </AccordionSection>
    </div>
  );
};

export const Checklist = ({ children, filtering = true, headingLevel }: ChecklistProps) => {
  const checklistId = useId();
  const listRef = React.useRef<HTMLDivElement>(null);

  const [allChildren, setAllChildren] = useState<HTMLLIElement[]>([]);
  const [allTheTags, setAllTheTags] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [totalChildren, setTotalChildren] = useState<number>(0);
  const [shownChildren, setShownChildren] = useState<number>(0);

  const isSelectedTag = (tag: string) => selectedTags.includes(tag);

  const toggleTag = (tag: string, force?: boolean) => {
    const newSelected = typeof force === 'boolean' ? force : !isSelectedTag(tag);

    const newArray = newSelected ? [...selectedTags, tag] : selectedTags.filter((x) => x !== tag);

    setSelectedTags(newArray);
  };

  const fieldsetLabelId = useId();

  React.useEffect(() => {
    if (!filtering) {
      return;
    }

    const list = listRef.current;
    if (!list) return;
    const tags = new Set<string>();
    const items = Array.from(list.querySelectorAll<HTMLLIElement>('[data-tags]'));
    items.forEach((li) => {
      li.dataset['tags']?.split(',')?.forEach((tag) => tag && tags.add(tag));
    });
    setAllChildren(items);
    setAllTheTags([...tags]);
    setTotalChildren(items.length);
    setSelectedTags([...tags]);
  }, []);

  React.useEffect(() => {
    if (!filtering) {
      return;
    }
    const tagsToTest = selectedTags;
    const childrenToShow: HTMLLIElement[] = [];
    const childrenToHide: HTMLLIElement[] = [];

    allChildren.forEach((child) => {
      const tags = child.dataset['tags']?.split(',') || [];
      if (tags.some((tag) => tagsToTest.includes(tag))) {
        childrenToShow.push(child);
      } else {
        childrenToHide.push(child);
      }
    });

    childrenToShow.forEach((child) => (child.hidden = false));
    childrenToHide.forEach((child) => (child.hidden = true));

    setShownChildren(childrenToShow.length);
  }, [selectedTags]);

  return (
    <div>
      {filtering ? (
        <div className="ma-filter-block">
          <Fieldset aria-describedby="filter-results" aria-labelledby={fieldsetLabelId}>
            <Heading level={headingLevel} id={fieldsetLabelId}>
              Filter acceptatiecriteria voor:
            </Heading>
            {Array.from(allTheTags).map((tag) => {
              const key = `${checklistId}-${tag}`;
              return (
                <FormField key={key} type="checkbox">
                  <Checkbox checked={isSelectedTag(tag)} id={key} onChange={() => toggleTag(tag)} />
                  <FormLabel htmlFor={key}>{tag}</FormLabel>
                </FormField>
              );
            })}
          </Fieldset>
          <div>
            <>
              <Paragraph role="status">
                {shownChildren} van de {totalChildren} items zijn nu zichtbaar.
              </Paragraph>
              {shownChildren < totalChildren ? (
                <Button
                  purpose="secondary"
                  onClick={() => {
                    setSelectedTags(allTheTags);
                  }}
                >
                  Toon alles
                </Button>
              ) : (
                <></>
              )}
            </>
          </div>
        </div>
      ) : null}

      <Accordion className="ma-new-checklist" role="list" ref={listRef}>
        {children}
      </Accordion>
    </div>
  );
};
