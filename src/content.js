// All editable content lives here.
// Photos: place files in src/assets/photos/photo-01.jpg ... photo-12.jpg
// If a photo is missing, the UI shows a cute placeholder frame.

export const GIRLFRIEND_NAME = '[NAME]'

export const pages = [
  {
    id: 'cover',
    type: 'cover',
    title: 'Happy',
    titleAccent: 'Birthday!',
    name: GIRLFRIEND_NAME,
    subtitle: 'Tap to turn the page ♡',
    photos: [{ src: 'photo-01.jpg', alt: 'A favorite photo of us', rotate: -2, tape: 'pink' }],
  },
  {
    id: 'wishing',
    type: 'photoTrio',
    heading: 'Wishing you a day as special as you are!',
    photos: [
      { src: 'photo-02.jpg', alt: 'A sweet memory together', rotate: -4, tape: 'pink', caption: '' },
      { src: 'photo-03.jpg', alt: 'A happy moment', rotate: 2, tape: 'lavender', caption: '' },
      { src: 'photo-04.jpg', alt: 'Another beautiful memory', rotate: -1, tape: 'mustard', caption: '' },
    ],
    listTitle: 'May your birthday be filled with:',
    listItems: ['Love', 'Laughter', 'Happiness', 'Success', 'Beautiful memories'],
    note: "You're one of a kind, and there's something so special about the person you are. Never stop being you, never stop smiling, and never let the world dim your light. You deserve all the beautiful things life has to offer. Keep shining, always! ♡",
  },
  {
    id: 'began',
    type: 'photoNote',
    kicker: 'Chapter 1',
    title: 'Where it all',
    titleAccent: 'began',
    photos: [{ src: 'photo-05.jpg', alt: 'Where our story began', rotate: 2, tape: 'lavender' }],
    note: "Out of everyone in the world, I'm so glad it was you.",
    noteStyle: 'highlight',
  },
  {
    id: 'favorite',
    type: 'photoNote',
    kicker: 'My favorite',
    title: 'My favorite picture',
    titleAccent: 'of us',
    photos: [{ src: 'photo-06.jpg', alt: 'My favorite picture of us', rotate: -2, tape: 'pink', large: true }],
    note: 'This moment lives in my heart rent-free forever.',
    noteStyle: 'highlight',
  },
  {
    id: 'love-about-you',
    type: 'listPage',
    kicker: 'Just a few of the million reasons',
    title: 'Things I love',
    titleAccent: 'about you',
    items: [
      'Your smile that makes everything brighter',
      'Your magical eyes',
      'Your kindness and the way you care',
      'How you make ordinary moments magical',
      'Those little laughs when we are together'
      
    ],
    doodle: 'hearts',
  },
  {
    id: 'memory',
    type: 'memory',
    kicker: 'Never forget',
    title: 'A memory I\'ll',
    titleAccent: 'never forget',
    photos: [
      { src: 'photo-07.jpg', alt: 'A memory I cherish', rotate: -3, tape: 'pink' },
      { src: 'photo-08.jpg', alt: 'Another memory I cherish', rotate: 3, tape: 'lavender' },
    ],
    note: "This day is proof that the best moments in life are the ones with you. I'd relive it a thousand times.",
  },
  {
    id: 'ordinary',
    type: 'photoNote',
    kicker: 'Everyday magic',
    title: 'You make ordinary days',
    titleAccent: 'special',
    photos: [{ src: 'photo-09.jpg', alt: 'An ordinary day made special', rotate: 1, tape: 'mustard' }],
    note: 'Even the simplest days feel like my favorite adventure when I\'m with you.',
    noteStyle: 'highlight',
  },
  {
    id: 'jokes',
    type: 'notesPage',
    kicker: 'Us being us',
    title: 'Our little',
    titleAccent: 'inside jokes',
    notes: [
      "That one look we give each other... and instantly know.",
      "Our 'five more minutes' that somehow becomes an hour.",
      "The way we laugh at things nobody else would understand.",
    ],
  },
  {
    id: 'thank-you',
    type: 'listPage',
    kicker: 'From my heart',
    title: 'Thank you',
    titleAccent: 'for…',
    items: [
      'Being my safe place on hard days',
      'Believing in me when I forget to',
      'All the little things you do that mean so much',
      'Being you, exactly as you are',
      'For loving me the most'
    ],
    doodle: 'sparkles',
  },
  {
    id: 'wishes',
    type: 'listPage',
    kicker: 'This year and always',
    title: 'My wishes for you',
    titleAccent: 'this year',
    items: [
      'May you feel how deeply loved you are',
      'May your dreams get closer every day',
      'May you get success in each step',
      'May you laugh until your cheeks hurt',
      'May you always know how special you are to me',
    ],
    doodle: 'stars',
  },
  {
    id: 'letter',
    type: 'letter',
   
    title: 'A little letter',
    titleAccent: 'for you',
    letter: `Happy Birthday sanu ❤️

I don't think you realize how much you mean to me. You're not just my love, you're my safe place, my happiness, and one of the best parts of my life that ever happened to me.

Thank you for being there, for all the random talks, stupid jokes, endless laughs, and for simply being you. You are in my life, and honestly, I'm so grateful for that.

I hope life gives you all the happiness you deserve, all the things you've been wishing for, and countless reasons to smile. No matter where life takes us, I hope we always stay the same.

I love you the most, sanu ❤️

Forever your love ❤️`,
    photos: [{ src: 'photo-10.jpg', alt: 'Us, always', rotate: -2, tape: 'pink', small: true }],
  },
  {
    id: 'finale',
    type: 'finale',
    title: "Here's to you and",
    titleAccent: 'all your dreams!',
    photos: [{ src: 'photo-11.jpg', alt: 'The birthday girl', rotate: 1, tape: 'lavender', large: true }],
    closing: 'I love you the most ♡',
    sub: 'Happy birthday, my favorite person.',
  },
]
