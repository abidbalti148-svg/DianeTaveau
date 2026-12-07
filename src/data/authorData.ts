export interface BookItem {
  id: 'rules' | 'school' | 'snail';
  title: string;
  subtitle: string;
  description: string;
  coverSrc: string;
  editionNote: string;
  audience: string;
  price: number;
  purchaseUrl?: string;
  ctaLabel: string;
  showcaseParagraphs: string[];
  showcaseCta: string;
}

export const BOOKS: BookItem[] = [
  {
    id: 'rules',
    title: 'The Rules',
    subtitle: 'Hardcover & Paperback',
    description: 'Five simple, unforgettable habits from the stage that bring confidence into every room. Pick up your copy today.',
    coverSrc: '/assets/extracted/book-the-rules-v2.webp',
    editionNote:
      'Born in warm, lively rehearsal rooms, these five honest habits have guided countless casts through opening night jitters and everyday life. Easy to read in one sitting and impossible to forget, it is the book you will buy once and gift to everyone you care about.',
    audience: 'Performers, creative teams, and anyone looking for a lift',
    price: 22,
    ctaLabel: 'Get Your Copy',
    showcaseParagraphs: [
      'Welcome backstage. Before any cast begins rehearsal, Diane shares five warm, honest reminders that turn a room full of strangers into a team that truly has each other’s back.',
      'Readers tell us they came for the stage stories and stayed for how quickly those five ideas lifted their mornings, their work, and their confidence. Grab a copy for your own shelf or someone you love.',
    ],
    showcaseCta: 'Grab Your Copy of The Rules',
  },
  {
    id: 'school',
    title: 'The Rules: School Edition',
    subtitle: 'Student & Classroom Edition',
    description: 'Give young actors and drama clubs the confidence to shine onstage and support each other every step of the way.',
    coverSrc: '/assets/extracted/book-school-edition-v2.webp',
    editionNote:
      'A favorite for drama teachers, youth directors, and student casts everywhere. Full of heartfelt encouragement that calms opening night butterflies, builds real teamwork, and makes every rehearsal feel welcoming.',
    audience: 'Drama teachers, student casts, and young performers',
    price: 18,
    ctaLabel: 'Get Your Copy',
    showcaseParagraphs: [
      'Every young performer deserves to walk into rehearsal feeling seen, encouraged, and excited to create. This special edition brings Diane’s warmest stage wisdom straight to students and drama classrooms.',
      'Whether you are ordering a set for your drama program or surprising a young actor at home, these pages help turn nervous energy into lasting pride onstage.',
    ],
    showcaseCta: 'Order the School Edition',
  },
  {
    id: 'snail',
    title: 'The Snail and the Sloth',
    subtitle: 'Illustrated Picture Book',
    description: 'A heartwarming bedtime tale wrapped in patience, kindness, and a gentle reminder to savor every moment.',
    coverSrc: '/assets/extracted/book-snail-sloth.webp',
    editionNote:
      'In a world always rushing to the next thing, two lovable friends invite your little ones to slow down, smile, and love exactly who they are. A cozy read aloud keepsake families reach for night after night.',
    audience: 'Kids, parents, and cozy bedtime readers',
    price: 16,
    ctaLabel: 'Get Your Copy',
    showcaseParagraphs: [
      'Curl up together tonight. When everything around them moves way too fast, two gentle friends remind young readers that slowing down is right where the magic lives.',
      'Made to become your family’s favorite bedtime ritual, this illustrated keepsake is a thoughtful gift for birthdays, classrooms, and quiet evenings at home.',
    ],
    showcaseCta: 'Bring This Story Home',
  },
];

export const AUTHOR_STATS = [
  { value: '8', label: 'Age she first stepped onstage' },
  { value: '10', label: 'Age she wrote her first play' },
  { value: '15', label: 'Years in the director’s chair' },
  { value: '3', label: 'Years of theatre training' },
];

export const SCHOOL_HIGHLIGHTS = [
  {
    title: 'A warm, welcoming voice',
    body: 'Written the way a favorite teacher talks to their cast: encouraging, funny, and easy to remember.',
  },
  {
    title: 'Made for the whole cast',
    body: 'From lead roles to stagehands in the wings, every student feels included and proud of their part.',
  },
  {
    title: 'Lessons they keep for life',
    body: 'Confidence and kindness students practice onstage and carry home with them every day.',
  },
];
