export type Message = {
  id: string;
  /** Position in the source list: archived messages that come back take this place again. */
  order: number;
  sender: string;
  subject: string;
  /** The line the list shows under the subject. */
  preview: string;
  /** The paragraphs of the message. */
  body: string[];
  time: string;
  unread: boolean;
  starred: boolean;
};

type Seed = Omit<Message, 'id' | 'order'>;

const SEEDS: Seed[] = [
  {
    sender: 'Maya Okafor',
    subject: 'Lunch on Thursday?',
    preview: 'I found a place near the studio with a good vegetarian menu.',
    body: [
      'I found a place near the studio with a good vegetarian menu. They take bookings only before noon, so I can reserve a table for four if you are in.',
      'Let me know by tomorrow evening and I will confirm with the others.',
    ],
    time: '10:42',
    unread: true,
    starred: false,
  },
  {
    sender: 'Atlas Travel',
    subject: 'Your itinerary for Lisbon',
    preview: 'Your flights and the hotel are confirmed. Check-in opens 24 hours before.',
    body: [
      'Your flights and the hotel are confirmed. Check-in opens 24 hours before departure, and your boarding passes will be in this message.',
      'The hotel is a ten minute walk from the station. Reception closes at midnight, so tell us if you land later than that.',
      'Have a good trip.',
    ],
    time: '09:15',
    unread: true,
    starred: true,
  },
  {
    sender: 'Daniel Reyes',
    subject: 'Design review notes',
    preview: 'Thanks for walking us through the navigation changes yesterday.',
    body: [
      'Thanks for walking us through the navigation changes yesterday. The team liked the rail on tablets and asked whether the bar could keep its labels on small phones.',
      'I wrote the open questions in the review document. Could you take a look before Friday?',
    ],
    time: '08:03',
    unread: false,
    starred: false,
  },
  {
    sender: 'Priya Natarajan',
    subject: 'Quarterly report draft',
    preview: 'The draft is ready for your comments. The charts are still placeholders.',
    body: [
      'The draft is ready for your comments. The charts are still placeholders, and the numbers for the last month will come in on Monday.',
      'Please leave comments in the document rather than in a reply, so nothing gets lost.',
    ],
    time: 'Yesterday',
    unread: true,
    starred: false,
  },
  {
    sender: 'Library Services',
    subject: 'Two items are due soon',
    preview: 'Two of your loans are due on Saturday. You can renew them online.',
    body: [
      'Two of your loans are due on Saturday. You can renew them online unless another reader has asked for them.',
      'Late returns are charged per day, so renew early if you need more time.',
    ],
    time: 'Yesterday',
    unread: false,
    starred: false,
  },
  {
    sender: 'Tomás Herrera',
    subject: 'Photos from the weekend',
    preview: 'I put everything in a shared album. The ones from the lake came out well.',
    body: [
      'I put everything in a shared album. The ones from the lake came out well, especially the sunrise.',
      'Add your own when you get a moment. The link works without an account.',
    ],
    time: 'Yesterday',
    unread: false,
    starred: true,
  },
  {
    sender: 'Grace Lindqvist',
    subject: 'Moving the sync to 15:00',
    preview: 'Two people have a clash at 14:00, so I am moving the weekly sync an hour later.',
    body: [
      'Two people have a clash at 14:00, so I am moving the weekly sync an hour later. The invite is updated.',
      'If 15:00 does not work for you, say so and we will find another slot.',
    ],
    time: 'Mon',
    unread: false,
    starred: false,
  },
  {
    sender: 'Orbit Bank',
    subject: 'A new sign-in to your account',
    preview: 'We noticed a sign-in from a new device. If it was you, there is nothing to do.',
    body: [
      'We noticed a sign-in from a new device. If it was you, there is nothing to do.',
      'If it was not, change your password and contact us from the app. We will never ask for your password in a message.',
    ],
    time: 'Mon',
    unread: true,
    starred: false,
  },
  {
    sender: 'Hannah Becker',
    subject: 'Recipe you asked about',
    preview: 'The trick is to toast the spices before they go into the pot.',
    body: [
      'The trick is to toast the spices before they go into the pot. Two minutes in a dry pan is enough, and the kitchen will smell wonderful.',
      'Use the red lentils, and add the lemon at the very end.',
    ],
    time: 'Mon',
    unread: false,
    starred: false,
  },
  {
    sender: 'Cinema Club',
    subject: 'This month: three films on migration',
    preview: 'We open on the 12th with a restored print and a short talk before the film.',
    body: [
      'We open on the 12th with a restored print and a short talk before the film. Doors open at 19:00 and seating is not assigned.',
      'Members get a seat for the second screening on the same night.',
    ],
    time: 'Sun',
    unread: false,
    starred: false,
  },
  {
    sender: 'Wei Zhang',
    subject: 'Can you review my pull request?',
    preview: 'It is small: one component, its page and the example screen.',
    body: [
      'It is small: one component, its page and the example screen. I tried to keep the commits readable, so reviewing them in order should be easy.',
      'The only part I am unsure about is the motion on the open state.',
    ],
    time: 'Sun',
    unread: true,
    starred: false,
  },
  {
    sender: 'Elena Marchetti',
    subject: 'Welcome to the neighbourhood garden',
    preview: 'Your plot is number 14, next to the water tank. The first workday is on the 3rd.',
    body: [
      'Your plot is number 14, next to the water tank. The first workday is on the 3rd, and tools are kept in the green shed.',
      'Bring gloves and a hat, the plots get a lot of sun.',
    ],
    time: 'Sat',
    unread: false,
    starred: false,
  },
  {
    sender: 'Noah Fischer',
    subject: 'Invoice 2041',
    preview: 'The invoice for November is attached. Payment is due within 30 days.',
    body: [
      'The invoice for November is attached. Payment is due within 30 days.',
      'The hours match what we agreed on the call. Tell me if anything looks off.',
    ],
    time: 'Sat',
    unread: false,
    starred: false,
  },
  {
    sender: 'Sofia Alvarez',
    subject: 'Book recommendations',
    preview: 'You asked for something short and strange. Start with the one about the lighthouse.',
    body: [
      'You asked for something short and strange. Start with the one about the lighthouse, it takes an afternoon.',
      'The second is longer and slower, but worth it for the last fifty pages.',
    ],
    time: 'Fri',
    unread: false,
    starred: true,
  },
  {
    sender: 'Kofi Mensah',
    subject: 'Running club: new route',
    preview: 'We are changing the Tuesday route to avoid the roadworks by the bridge.',
    body: [
      'We are changing the Tuesday route to avoid the roadworks by the bridge. The new loop is a little longer, about seven kilometres.',
      'We meet at the usual place at 18:30.',
    ],
    time: 'Fri',
    unread: false,
    starred: false,
  },
  {
    sender: 'Aiko Tanaka',
    subject: 'Thank you',
    preview: 'The workshop was exactly what the team needed. Everyone is still talking about it.',
    body: [
      'The workshop was exactly what the team needed. Everyone is still talking about it, and two people have already started using the templates.',
      'We would like to book you again in spring.',
    ],
    time: 'Thu',
    unread: false,
    starred: false,
  },
];

/** The messages the Inbox starts with, newest first. */
export const MESSAGES: Message[] = SEEDS.map((seed, order) => ({ ...seed, id: `m${order}`, order }));

/** Up to two letters for the avatar of a sender. */
export function initialsOf(sender: string): string {
  return sender
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('');
}

export type InboxFilter = 'all' | 'unread' | 'starred';

export const INBOX_FILTERS: { value: InboxFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'starred', label: 'Starred' },
];

/** The filter a search param names, or `all` when it names none. */
export function parseInboxFilter(value: string | string[] | undefined): InboxFilter {
  const found = INBOX_FILTERS.find((filter) => filter.value === value);
  return found ? found.value : 'all';
}

/** Whether the filter lets the message through. */
export function passesFilter(message: Message, filter: InboxFilter): boolean {
  if (filter === 'unread') return message.unread;
  if (filter === 'starred') return message.starred;
  return true;
}
