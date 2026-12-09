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
