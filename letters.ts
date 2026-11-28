export interface Letter {
  id: string;
  title: string;
  emoji: string;
  /** One entry per paragraph. Use "\n" inside an entry for a line break. */
  paragraphs: string[];
}

export const letters: Letter[] = [
  {
    id: 'letter-1',
    title: 'A Little Letter for You',
    emoji: '💌',
    paragraphs: [
      'Dear DEYAM,',
      `I wanted to take a moment to tell you something I don't say often enough: you matter. Not just to me, but to everyone around you.`,
      `You have this incredible ability to light up a room just by being in it. Your laugh is contagious, your kindness is genuine, and your presence makes everything feel a little bit better.`,
      `I'm so grateful that life brought us together. You're not just my friend—you're my sister, my confidant, my adventure buddy, and my safe place.`,
      'Thank you for being exactly who you are.',
      'With all my love,\nYour Not-by-Blood Sister ❤️',
    ],
  },
  {
    id: 'letter-2',
    title: `Why You're Special`,
    emoji: '✨',
    paragraphs: [
      'Hey DEYAM,',
      'You want to know what makes you special? Let me count the ways:',
      [
        'You listen without judgment.',
        `You celebrate my wins like they're your own.`,
        'You show up when it matters.',
        'You make me laugh until my stomach hurts.',
        `You're brave enough to be vulnerable.`,
        'You dream big and work hard.',
        `You're loyal beyond measure.`,
        'You see the good in people.',
        'You make the world kinder just by existing in it.',
      ].join('\n'),
      `But most importantly, you're authentically, unapologetically YOU. And that's the most beautiful thing about you.`,
      'Never change, my dear.',
      'Forever yours,\nYour Sister ❤️',
    ],
  },
  {
    id: 'letter-3',
    title: 'Things I Never Say',
    emoji: '💭',
    paragraphs: [
      'DEYAM,',
      `There are things I don't say often enough, so I'm saying them now:`,
      `I'm proud of you. Not just for your achievements, but for how you handle challenges with grace.`,
      `I admire your strength. I'm inspired by your kindness. I'm amazed by your resilience. I'm grateful for your patience with me. I'm blessed to have you in my life.`,
      'You make me want to be a better person. You remind me what true friendship looks like.',
      `You've taught me that family isn't always about blood—it's about love, loyalty, and choosing each other every single day.`,
      'Thank you for being my person.',
      'All my love,\nYour Sister ❤️',
    ],
  },
  {
    id: 'letter-4',
    title: 'My Favourite Human',
    emoji: '👑',
    paragraphs: [
      'To My Favourite Human,',
      `If I had to describe you in one sentence, it would be: "She's the kind of person who makes you believe in the goodness of the world."`,
      `You're my favourite person to laugh with, cry with, dream with, and just be with.`,
      `You don't judge me for my weird habits. You celebrate my quirks. You support my dreams even when they seem impossible. You're there at 3 AM when I need to talk. You remember the little things that matter to me.`,
      `You're not just my favourite human—you're my home.`,
      'Happy Birthday to the most amazing person I know.',
      'Forever grateful,\nYour Sister ❤️',
    ],
  },
  {
    id: 'letter-5',
    title: 'A Promise Forever',
    emoji: '🤝',
    paragraphs: [
      'My Dearest DEYAM,',
      'I want to make you a promise today, on your birthday:',
      [
        'I promise to always be there for you—through the good times and the hard times.',
        `I promise to celebrate your victories like they're my own.`,
        `I promise to hold your hand when you're scared.`,
        `I promise to believe in you even when you don't believe in yourself.`,
        'I promise to love you unconditionally, without expectations or conditions.',
      ].join('\n'),
      'I promise that no matter where life takes us, no matter how much time passes, you will always have someone cheering for you, supporting you, and wishing the very best for you.',
      'You are my forever person.',
      'With all my heart,\nYour Sister ❤️',
    ],
  },
  {
    id: 'letter-6',
    title: 'From Your Not-by-Blood Family',
    emoji: '❤️',
    paragraphs: [
      'Dear DEYAM,',
      'They say family is what you make it. And you, my dear, are the family I chose.',
      `You've been there through every chapter of my life. You've seen me at my best and my worst, and you loved me anyway. You've celebrated my wins, dried my tears, and reminded me of my strength when I forgot it.`,
      `You're not my sister by blood, but you're my sister by heart. And that bond is stronger than any DNA could ever be.`,
      'On your birthday, I want you to know: you are loved, you are valued, and you are cherished. Not just today, but every single day.',
      'Happy Birthday to my forever sister.',
      'All my love,\nYour Family ❤️',
    ],
  },
];
