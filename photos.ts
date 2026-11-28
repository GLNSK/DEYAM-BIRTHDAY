export interface Photo {
  id: string;
  src: string;
  caption: string;
  date?: string;
  layout: 'polaroid' | 'film' | 'tilted' | 'heart' | 'rounded';
}

// Put your pictures in /public/images and keep the file names below (or change them here).
export const photos: Photo[] = [
  { id: 'photo-1', src: '/images/photo-1.jpg', caption: 'Our first adventure together', date: '2020', layout: 'polaroid' },
  { id: 'photo-2', src: '/images/photo-2.jpg', caption: 'Laughing at silly jokes', date: '2021', layout: 'tilted' },
  { id: 'photo-3', src: '/images/photo-3.jpg', caption: 'Coffee dates and heart talks', date: '2021', layout: 'rounded' },
  { id: 'photo-4', src: '/images/photo-4.jpg', caption: 'You, being your beautiful self', date: '2022', layout: 'polaroid' },
  { id: 'photo-5', src: '/images/photo-5.jpg', caption: 'Midnight adventures', date: '2022', layout: 'film' },
  { id: 'photo-6', src: '/images/photo-6.jpg', caption: 'Sunshine and smiles', date: '2022', layout: 'tilted' },
  { id: 'photo-7', src: '/images/photo-7.jpg', caption: 'Sisters by choice', date: '2023', layout: 'heart' },
  { id: 'photo-8', src: '/images/photo-8.jpg', caption: 'Creating memories', date: '2023', layout: 'rounded' },
  { id: 'photo-9', src: '/images/photo-9.jpg', caption: 'Your infectious laugh', date: '2023', layout: 'polaroid' },
  { id: 'photo-10', src: '/images/photo-10.jpg', caption: 'Best moments with you', date: '2023', layout: 'tilted' },
  { id: 'photo-11', src: '/images/photo-11.jpg', caption: 'Forever grateful', date: '2024', layout: 'rounded' },
  { id: 'photo-12', src: '/images/photo-12.jpg', caption: 'You make life beautiful', date: '2024', layout: 'film' },
  { id: 'photo-13', src: '/images/photo-13.jpg', caption: 'Our bond is unbreakable', date: '2024', layout: 'polaroid' },
  { id: 'photo-14', src: '/images/photo-14.jpg', caption: 'Cheers to us', date: '2024', layout: 'tilted' },
  { id: 'photo-15', src: '/images/photo-15.jpg', caption: 'Every moment counts', date: '2024', layout: 'heart' },
  { id: 'photo-16', src: '/images/photo-16.jpg', caption: 'You are my person', date: '2024', layout: 'rounded' },
  { id: 'photo-17', src: '/images/photo-17.jpg', caption: 'Grateful for you', date: '2024', layout: 'polaroid' },
  { id: 'photo-18', src: '/images/photo-18.jpg', caption: 'Sisters forever', date: '2024', layout: 'film' },
  { id: 'photo-19', src: '/images/photo-19.jpg', caption: 'Love you endlessly', date: '2024', layout: 'tilted' },
  { id: 'photo-20', src: '/images/photo-20.jpg', caption: 'Happy Birthday, DEYAM!', date: '2024', layout: 'heart' },
];
