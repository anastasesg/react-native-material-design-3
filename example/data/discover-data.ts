import type { MaterialSymbol } from 'react-native-material-design-3/ui/icon';

export type DiscoverTab = 'for-you' | 'places' | 'events';

export type DiscoverTone = 'primary' | 'secondary' | 'tertiary';

export type DiscoverItem = {
  id: string;
  tab: DiscoverTab;
  category: string;
  title: string;
  meta: string;
  icon: MaterialSymbol;
  /** The tonal container the artwork sits on. Cycles through the three accents in list order. */
  tone: DiscoverTone;
  /** A guide the person is part way through: the card shows its progress. */
  visited?: { done: number; total: number };
  /** The lead item of its tab. From three columns up it spans two. */
  feature?: boolean;
};

export const TABS: { value: DiscoverTab; label: string; icon: MaterialSymbol }[] = [
  { value: 'for-you', label: 'For you', icon: 'auto_awesome' },
  { value: 'places', label: 'Places', icon: 'location_on' },
  { value: 'events', label: 'Events', icon: 'event' },
];

export function isTab(value: string): value is DiscoverTab {
  return TABS.some((tab) => tab.value === value);
}

type Seed = Omit<DiscoverItem, 'id' | 'tab' | 'tone'>;

const SEEDS: Record<DiscoverTab, Seed[]> = {
  'for-you': [
    {
      category: 'Food',
      title: 'Ten bakeries worth the queue',
      meta: 'Guide · 8 min read',
      icon: 'bakery_dining',
      feature: true,
    },
    {
      category: 'Outdoors',
      title: 'A weekend on the coastal path',
      meta: 'Guide · 12 min read',
      icon: 'hiking',
      visited: { done: 3, total: 5 },
    },
    { category: 'Culture', title: 'Small museums that reward a slow visit', meta: 'List · 6 min read', icon: 'museum' },
    { category: 'Music', title: 'Where to hear live jazz tonight', meta: 'List · 4 min read', icon: 'piano' },
    {
      category: 'Food',
      title: 'Noodle shops by the harbour',
      meta: 'Guide · 7 min read',
      icon: 'ramen_dining',
      visited: { done: 1, total: 4 },
    },
    {
      category: 'Outdoors',
      title: 'Five gardens in bloom this month',
      meta: 'List · 5 min read',
      icon: 'local_florist',
    },
    {
      category: 'Culture',
      title: 'Street art, neighbourhood by neighbourhood',
      meta: 'Guide · 10 min read',
      icon: 'palette',
    },
    {
      category: 'Outdoors',
      title: 'Cycling routes that avoid the traffic',
      meta: 'Guide · 9 min read',
      icon: 'directions_bike',
      visited: { done: 2, total: 6 },
    },
    { category: 'Food', title: 'The best flat whites in town', meta: 'List · 3 min read', icon: 'local_cafe' },
    { category: 'Music', title: 'Record shops with a listening corner', meta: 'List · 5 min read', icon: 'music_note' },
    { category: 'Culture', title: 'Stories behind the old town gates', meta: 'Read · 11 min read', icon: 'castle' },
    { category: 'Outdoors', title: 'Kayaking the quiet side of the bay', meta: 'Guide · 8 min read', icon: 'kayaking' },
  ],
  places: [
    {
      category: 'Landmarks',
      title: 'The old lighthouse',
      meta: '2.1 km away · Open until 18:00',
      icon: 'landscape',
      feature: true,
    },
    {
      category: 'Parks',
      title: 'Riverside gardens',
      meta: '800 m away · Always open',
      icon: 'park',
      visited: { done: 2, total: 4 },
    },
    { category: 'Cafes', title: 'Corner Roastery', meta: '350 m away · Open until 17:00', icon: 'local_cafe' },
    { category: 'Museums', title: 'Maritime museum', meta: '1.4 km away · Open until 17:30', icon: 'museum' },
    { category: 'Parks', title: 'Hilltop viewpoint', meta: '3.8 km away · Always open', icon: 'forest' },
    { category: 'Cafes', title: 'The Bread Room', meta: '600 m away · Open until 15:00', icon: 'bakery_dining' },
    { category: 'Landmarks', title: 'The clock tower', meta: '1.1 km away · Always open', icon: 'castle' },
    { category: 'Museums', title: 'Contemporary art hall', meta: '2.6 km away · Open until 19:00', icon: 'brush' },
    {
      category: 'Parks',
      title: 'Botanic glasshouse',
      meta: '4.2 km away · Open until 16:00',
      icon: 'local_florist',
      visited: { done: 1, total: 3 },
    },
    { category: 'Cafes', title: 'Wine and cheese cellar', meta: '900 m away · Open until 23:00', icon: 'wine_bar' },
    { category: 'Landmarks', title: 'Chapel on the cliff', meta: '5.0 km away · Open until 18:00', icon: 'church' },
    { category: 'Museums', title: 'Photography house', meta: '1.9 km away · Open until 18:00', icon: 'photo_camera' },
  ],
  events: [
    {
      category: 'Music',
      title: 'Open-air concert on the pier',
      meta: 'Sat 20:00 · Free entry',
      icon: 'mic',
      feature: true,
    },
    { category: 'Food', title: 'Night market opening', meta: 'Fri 18:00 · Old harbour', icon: 'celebration' },
    { category: 'Sport', title: 'Community five-a-side', meta: 'Sun 10:00 · Town pitch', icon: 'sports_soccer' },
    {
      category: 'Culture',
      title: 'Late opening at the theatre',
      meta: 'Thu 19:30 · Main stage',
      icon: 'theaters',
      visited: { done: 2, total: 5 },
    },
    { category: 'Music', title: 'Jazz at the wine bar', meta: 'Fri 21:00 · Cellar room', icon: 'piano' },
    { category: 'Culture', title: 'Comedy night', meta: 'Sat 21:30 · Studio', icon: 'theater_comedy' },
    {
      category: 'Food',
      title: 'Cooking class for beginners',
      meta: 'Wed 18:00 · Community kitchen',
      icon: 'ramen_dining',
    },
    { category: 'Sport', title: 'Sunrise paddle on the bay', meta: 'Sun 06:30 · Boathouse', icon: 'sailing' },
    { category: 'Culture', title: 'Gallery walk with the artists', meta: 'Thu 17:00 · Arts quarter', icon: 'brush' },
    {
      category: 'Music',
      title: 'Choir open rehearsal',
      meta: 'Tue 19:00 · Church hall',
      icon: 'mic',
      visited: { done: 1, total: 3 },
    },
    { category: 'Food', title: 'Harvest dinner on the farm', meta: 'Sat 19:00 · Hill farm', icon: 'restaurant' },
    {
      category: 'Sport',
      title: 'Evening ride along the river',
      meta: 'Wed 18:30 · Riverside',
      icon: 'directions_bike',
    },
  ],
};

const TONES: DiscoverTone[] = ['primary', 'secondary', 'tertiary'];

/** Every item of every tab, in the order the feed shows them. */
export const ITEMS: DiscoverItem[] = TABS.flatMap(({ value: tab }) =>
  SEEDS[tab].map((seed, index) => ({
    ...seed,
    id: `${tab}-${index}`,
    tab,
    tone: TONES[index % TONES.length],
  })));

export function itemsOf(tab: DiscoverTab): DiscoverItem[] {
  return ITEMS.filter((item) => item.tab === tab);
}

/** The categories of a tab, in the order they first appear. */
export function categoriesOf(tab: DiscoverTab): string[] {
  return [...new Set(itemsOf(tab).map((item) => item.category))];
}
