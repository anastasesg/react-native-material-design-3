import type React from 'react';

import { ButtonsSection } from '@/components/perf-lab/buttons-section';
import { GroupsSection } from '@/components/perf-lab/groups-section';
import { BareListSection, ListSection, PlainListSection } from '@/components/perf-lab/list-section';
import { MenuSection } from '@/components/perf-lab/menu-section';
import { SplitSection } from '@/components/perf-lab/split-section';
import { BUTTON_COUNT, LIST_COUNT, type SectionId } from '@/data/perf-lab-sections';

export const SECTION_VIEWS: Record<SectionId, { title: string; Component: () => React.JSX.Element }> = {
  buttons: { title: `${BUTTON_COUNT} buttons, half with icons`, Component: ButtonsSection },
  list: { title: `Segmented list, ${LIST_COUNT} items`, Component: ListSection },
  'list-plain': { title: `${LIST_COUNT} list items outside a list`, Component: PlainListSection },
  'list-bare': { title: `Segmented list, ${LIST_COUNT} items, label only`, Component: BareListSection },
  groups: { title: 'Connected and standard button groups', Component: GroupsSection },
  split: { title: 'Split button', Component: SplitSection },
  menu: { title: 'Menu', Component: MenuSection },
};
