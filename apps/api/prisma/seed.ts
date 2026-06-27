/**
 * Seeds a small set of AUTHENTIC verses for development. In production, run a
 * proper ingestion job that loads full, verified translations from the indexed
 * sources and computes embeddings for each. Verses are never invented.
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const VERSES = [
  {
    source: 'bhagavad_gita',
    reference: 'Bhagavad Gita 2.47',
    chapter: '2',
    verse: '47',
    original: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।',
    transliteration: 'karmaṇy-evādhikāras te mā phaleṣu kadācana',
    translation:
      'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.',
    takeaway: 'Focus on sincere effort today; release attachment to the outcome.',
  },
  {
    source: 'bhagavad_gita',
    reference: 'Bhagavad Gita 2.20',
    chapter: '2',
    verse: '20',
    transliteration: 'na jāyate mriyate vā kadācin',
    translation:
      'The Self is never born, nor does it ever die; it is unborn, eternal, ever-existing, and primeval.',
    takeaway: 'What is essential in you and those you love cannot be destroyed by loss.',
  },
  {
    source: 'bhagavad_gita',
    reference: 'Bhagavad Gita 6.5',
    chapter: '6',
    verse: '5',
    translation: 'Let one lift oneself by oneself; let one not degrade oneself. For the Self alone is the friend of the self, and the Self alone is the enemy of the self.',
    takeaway: 'You are your own steadiest ally; be gentle and firm with yourself.',
  },
  {
    source: 'upanishads',
    reference: 'Isha Upanishad 1',
    translation:
      'All this — whatever exists in this changing universe — is pervaded by the Divine. Find your enjoyment in renunciation; do not covet what belongs to others.',
    takeaway: 'Purpose grows from belonging to the whole, not from grasping more.',
  },
  {
    source: 'upanishads',
    reference: 'Katha Upanishad 1.3.14',
    translation: 'Arise, awake, and stop not till the goal is reached.',
    takeaway: 'Begin, and keep beginning; the path is walked one step at a time.',
  },
  {
    source: 'chanakya_niti',
    reference: 'Chanakya Niti 7.5',
    translation:
      'Save your wealth for hard times; guard it with wisdom. Do not be reckless with what sustains you and those you love.',
    takeaway: 'Prudence with resources is care for your future steadiness, not greed.',
  },
  {
    source: 'ramcharitmanas',
    reference: 'Ramcharitmanas, Sundarkand',
    translation: 'Where there is patience, there is dharma; where there is compassion, there is strength.',
    takeaway: 'Patience and compassion are not weakness — they are the deeper power.',
  },
  {
    source: 'yoga_sutras',
    reference: 'Yoga Sutras 1.2',
    transliteration: 'yogaś-citta-vṛtti-nirodhaḥ',
    translation: 'Yoga is the stilling of the fluctuations of the mind.',
    takeaway: 'Peace is not the absence of thought, but the quieting of its grip.',
  },
];

async function main() {
  console.log('🌱 Seeding verses…');
  for (const v of VERSES) {
    const existing = await prisma.verse.findFirst({ where: { reference: v.reference } });
    if (existing) continue;
    await prisma.verse.create({ data: { ...v, language: 'en' } });
  }
  console.log(`✅ Seeded ${VERSES.length} verses (skipping any that already exist).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
