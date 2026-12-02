/** A run of neighbouring items that name the same section. */
type SectionGroup<Item> = {
  /** The first item's key. A section can come up twice with others between, so its name is not unique. */
  key: string;
  section: string | undefined;
  items: Item[];
};

/** Groups neighbouring items by their section, in order, for a navigator that lists its routes. */
function groupBySection<Item extends { key: string; section: string | undefined }>(
  items: readonly Item[],
): SectionGroup<Item>[] {
  const groups: SectionGroup<Item>[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.section === item.section) {
      last.items.push(item);
    } else {
      groups.push({ key: item.key, section: item.section, items: [item] });
    }
  }
  return groups;
}

export type { SectionGroup };
export { groupBySection };
