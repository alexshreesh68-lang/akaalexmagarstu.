export interface DetailItem {
  title: string;
  description: string;
}

export interface SlideDetailContent {
  heading: string;
  intro: string;
  items: DetailItem[];
}

export interface SlideMeta {
  page: number;
  titleLight: string;
  titleBold: string;
  body: string;
  buttonLabel?: 'Know More' | 'Follow Us';
  detail?: SlideDetailContent;
}

export interface GalleryInstrument {
  id: string;
  name: string;
  family: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
}

export interface StudioPhotoItem {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export const OWNER_BRAND = {
  firstLine: 'Alex Shreesh',
  secondLine: 'Studio.',
  fullName: 'Alex Shreesh Studio',
  website: 'www.alexshreesh.com',
  email: 'alexshreesh68@gmail.com',
};

export const OWNER_PHOTOS = {
  smallPortrait: '/assets/aistudio/Copilot_20260702_210044_0e8e6b83.png',
  suitPortrait: '/assets/aistudio/Copilot_20260429_205153_8a797d8a.png',
  studioSeated: '/assets/aistudio/d_Image_rxkj5rxkj5rxkj5r_d4bfa1b1.jpg',
  studioHandsUp: '/assets/aistudio/Gemini_Generated_Image_rxkj5rxkj5rxkj5r_c5597ea8.jpg',
} as const;

export const STUDIO_SHOWCASE_PHOTOS: StudioPhotoItem[] = [
  {
    id: 'studio-session-seated',
    title: 'Inside the Booth',
    subtitle: 'Vocal Room · Alex Shreesh Studio',
    detail:
      'Captured inside the treated recording room surrounded by analog racks, studio monitors, and warm booth lighting where melodies, guitar tracks, and tabla rhythms come together.',
    image: OWNER_PHOTOS.studioSeated,
    alt: 'Alex Shreesh seated inside the recording studio surrounded by acoustic panels and studio gear',
    objectPosition: '50% 20%',
  },
  {
    id: 'studio-session-live',
    title: 'Studio Vibe',
    subtitle: 'Production Session · Alex Shreesh',
    detail:
      'Behind-the-scenes creative energy inside Alex Shreesh Studio—mixing expressive instrumentation with clean modern vocal production and authentic acoustic character.',
    image: OWNER_PHOTOS.studioHandsUp,
    alt: 'Alex Shreesh raising both hands inside the warm-lit music studio control room',
    objectPosition: '50% 20%',
  },
];

export const STUDIO_SONG = {
  title: 'Maya Vaneko Kasto Hora',
  artist: 'Alex Shreesh Studio',
  src: '/assets/aistudio/Maya_Vaneko_Kasto_Hora_aecca118.mp3',
} as const;

export const INSTRUMENT_PHOTOS = {
  acousticGuitar: '/src/assets/images/studio_acoustic_guitar_1797695500854.jpg',
  grandPiano: '/src/assets/images/studio_grand_piano_1797695501920.jpg',
  classicalTabla: '/src/assets/images/studio_classical_tabla_1797695501868.jpg',
  electricGuitar: '/src/assets/images/studio_electric_guitar_1797695501543.jpg',
  drumKit: '/src/assets/images/studio_drum_kit_1797695502127.jpg',
  musicMixing: '/src/assets/images/studio_music_mixing_1797695503685.jpg',
  violin: '/src/assets/images/studio_violin_1797696261424.jpg',
  bansuriFlute: '/src/assets/images/studio_bansuri_flute_1797696260993.jpg',
  bassGuitar: '/src/assets/images/studio_bass_guitar_1797696261510.jpg',
  harmonium: '/src/assets/images/studio_harmonium_1797696262751.jpg',
  saxophone: '/src/assets/images/studio_saxophone_1797696263282.jpg',
  sitar: '/src/assets/images/studio_sitar_1797696263187.jpg',
} as const;

/**
 * 10 pro-level studio musical instruments featured in the showcase gallery.
 */
export const GALLERY_INSTRUMENTS: GalleryInstrument[] = [
  {
    id: 'acoustic-guitar',
    name: 'Acoustic Guitar',
    family: 'Strings',
    summary: 'Warm bronze-string chords and expressive fingerstyle tones.',
    detail:
      'A six-string wooden cornerstone celebrated for resonant strumming, intricate picking patterns, and intimate vocal accompaniment across folk, pop, and unplugged sessions.',
    image: INSTRUMENT_PHOTOS.acousticGuitar,
    alt: 'Handcrafted wooden acoustic guitar close-up in dark studio lighting',
  },
  {
    id: 'grand-piano',
    name: 'Grand Piano',
    family: 'Keyboard',
    summary: 'Full 88-key dynamic range from soft whispers to bold chords.',
    detail:
      'Uniting bass, harmony, and soaring treble melody under weighted hammers, the grand piano anchors composition, cinematic scoring, and expressive solo performance.',
    image: INSTRUMENT_PHOTOS.grandPiano,
    alt: 'Grand piano black and ivory keys lit with subtle cobalt blue studio glow',
  },
  {
    id: 'classical-tabla',
    name: 'Classical Tabla',
    family: 'Percussion',
    summary: 'Paired wooden dayan and deep copper bayan hand drums.',
    detail:
      'Driven by nuanced finger technique, the tabla weaves intricate rhythmic cycles (taal) blending bright pitched strokes with resonant bass inflection across classical and fusion music.',
    image: INSTRUMENT_PHOTOS.classicalTabla,
    alt: 'Classical wooden dayan and hammered bayan tabla drums in dark studio',
  },
  {
    id: 'classical-violin',
    name: 'Violin',
    family: 'Strings',
    summary: 'Sustained bowed melodies with rich expressive vibrato.',
    detail:
      'Carved from resonant maple and spruce, the violin delivers singing lyrical lines, tender legato phrases, and soaring orchestral warmth inside acoustic and contemporary mixes.',
    image: INSTRUMENT_PHOTOS.violin,
    alt: 'Handcrafted wooden violin and bow under dark studio rim lighting',
  },
  {
    id: 'bansuri-flute',
    name: 'Bansuri Flute',
    family: 'Wind',
    summary: 'Airy golden bamboo flute crafted for soulful melodies.',
    detail:
      'A timeless breath-driven voice prized for fluid glides, meditative phrasing, and unmistakable organic warmth that pairs gracefully with guitar chords and classical tabla.',
    image: INSTRUMENT_PHOTOS.bansuriFlute,
    alt: 'Handcrafted bamboo bansuri flute with silk thread bindings on dark slate',
  },
  {
    id: 'bass-guitar',
    name: 'Bass Guitar',
    family: 'Strings',
    summary: 'Deep low-end groove locking rhythm and harmony together.',
    detail:
      'Four heavy-gauge wound strings anchor the bottom end of every arrangement, bridging kick drum pulses and upper chord voicings with warm, punchy studio articulation.',
    image: INSTRUMENT_PHOTOS.bassGuitar,
    alt: 'Matte black 4-string bass guitar body and chrome pickups in dark studio',
  },
  {
    id: 'harmonium',
    name: 'Harmonium',
    family: 'Keyboard',
    summary: 'Hand-pumped reed keyboard radiating timeless vocal warmth.',
    detail:
      'Built from carved teak with brass stops and ivory-style keys, the harmonium sustains rich harmonic drones and devotional melodies essential to South Asian vocal training and live sets.',
    image: INSTRUMENT_PHOTOS.harmonium,
    alt: 'Carved wooden classical harmonium keyboard with brass knobs in dark studio',
  },
  {
    id: 'tenor-saxophone',
    name: 'Saxophone',
    family: 'Brass & Wind',
    summary: 'Velvety golden brass tone built for soulful lead phrasing.',
    detail:
      'Combining single-reed nuance with sweeping brass resonance, the tenor saxophone glides effortlessly from smoky late-night ballads to bold rhythmic accents.',
    image: INSTRUMENT_PHOTOS.saxophone,
    alt: 'Polished golden brass tenor saxophone lit with subtle blue edge glow',
  },
  {
    id: 'classical-sitar',
    name: 'Sitar',
    family: 'Strings',
    summary: 'Shimmering sympathetic strings and arched fret bends.',
    detail:
      'Featuring a carved gourd resonator and delicate inlay work, the sitar produces unmistakable harmonic shimmer ideal for raga exploration and contemporary East-West fusion.',
    image: INSTRUMENT_PHOTOS.sitar,
    alt: 'Authentic classical wooden sitar with carved gourd and ivory inlay in dark studio',
  },
  {
    id: 'drum-kit',
    name: 'Acoustic Drums',
    family: 'Percussion',
    summary: 'Punchy shells and gleaming bronze cymbals driving every beat.',
    detail:
      'Uniting kick, snare, toms, and expressive cymbals into one dynamic kit, studio drums deliver the rhythmic backbone, fills, and lift behind modern recorded music.',
    image: INSTRUMENT_PHOTOS.drumKit,
    alt: 'Acoustic studio drum kit and bronze cymbals under low-key lighting',
  },
];

export const SLIDES: SlideMeta[] = [
  {
    page: 1,
    titleLight: 'Alex Shreesh',
    titleBold: 'Studio.',
    body: 'Welcome to Alex Shreesh Studio, a creative space exploring iconic musical instruments including guitar, piano, tabla, and drums. Discover how melody, rhythm, and modern studio craft unite to shape unforgettable sound.',
  },
  {
    page: 2,
    titleLight: 'The Art of',
    titleBold: 'Guitar',
    body: 'The guitar is a versatile six-string instrument celebrated for warm acoustic chords, smooth fingerstyle patterns, and expressive melodies. From gentle ballads to energetic riffs, it forms the harmonic soul of modern music.',
  },
  {
    page: 3,
    titleLight: 'Types of',
    titleBold: 'Instruments',
    body: 'Musical expression comes alive across string, keyboard, percussion, and wind families. Guitars shape harmony, pianos command full pitch ranges, and classical tabla drives intricate rhythmic cycles.',
    buttonLabel: 'Know More',
    detail: {
      heading: 'Six Core Musical Instruments at the Studio',
      intro:
        'Each instrument family contributes its own timbre, dynamic range, and rhythmic role inside a complete musical arrangement.',
      items: [
        {
          title: '01. Acoustic & Electric Guitar',
          description:
            'Six-string instruments delivering rich strummed chords, fingerpicked arpeggios, and expressive lead solos across every genre.',
        },
        {
          title: '02. Grand Piano & Keyboards',
          description:
            'An 88-key foundation combining full bass lines, lush harmony, and singing treble melodies under dynamic finger control.',
        },
        {
          title: '03. Classical Tabla',
          description:
            'Traditional paired hand drums uniting the pitched wooden dayan with the deep resonant bayan to anchor South Asian rhythms.',
        },
        {
          title: '04. Drums & Percussion',
          description:
            'Acoustic snares, kick drums, toms, and bronze cymbals creating the driving pulse, groove, and dynamic accents of a song.',
        },
        {
          title: '05. Bass Guitar',
          description:
            'Low-frequency foundation locking closely with drums and tabla to add warmth, depth, and harmonic movement.',
        },
        {
          title: '06. Flute & Wind Instruments',
          description:
            'Breath-driven melodic voices such as bansuri and flute that soar gracefully over guitar chords and piano harmonies.',
        },
      ],
    },
  },
  {
    page: 4,
    titleLight: 'The Sound of',
    titleBold: 'Piano',
    body: 'The piano unites melody and harmony inside a single keyboard of 88 expressive keys. Its responsive touch shifts smoothly from whispered delicate notes to bold, resonant concert chords.',
  },
  {
    page: 5,
    titleLight: 'Melody and',
    titleBold: 'Rhythm',
    body: 'Every memorable song balances expressive melodic phrasing with a steady rhythmic pulse. At Alex Shreesh Studio, guitar chords, piano harmonies, and tabla beats lock together seamlessly.',
    buttonLabel: 'Know More',
    detail: {
      heading: 'Core Building Blocks of Every Song',
      intro:
        'Strong arrangements weave pitch, harmony, timing, and feel together so every instrument has room to breathe and shine.',
      items: [
        {
          title: '01. Chords & Harmony',
          description:
            'Guitar progressions and piano voicings establish the emotional mood, tension, and release of a musical piece.',
        },
        {
          title: '02. Scales & Melody',
          description:
            'Memorable vocal lines and instrumental motifs built from classical ragas, major scales, and expressive minor modes.',
        },
        {
          title: '03. Tempo & Taal',
          description:
            'Crisp tabla bols and steady drum grooves organize beats into natural rhythmic cycles that carry listeners forward.',
        },
        {
          title: '04. Dynamic Expression',
          description:
            'Shifting softly from quiet verses to full, vibrant choruses gives live performances and recordings genuine emotion.',
        },
      ],
    },
  },
  {
    page: 6,
    titleLight: 'Classical',
    titleBold: 'Tabla',
    body: 'The tabla is a pair of hand drums blending the bright, pitched wooden dayan with the deep, booming bayan. Nuanced finger strokes weave timeless rhythmic patterns across folk, classical, and modern fusion music.',
  },
  {
    page: 7,
    titleLight: 'Practice and Daily',
    titleBold: 'Technique',
    body: 'Consistent daily practice transforms simple scales, chords, and beats into effortless musical storytelling. Focused posture, metronome timing, and careful listening build lasting confidence on every instrument.',
    buttonLabel: 'Know More',
    detail: {
      heading: 'Essential Practice Pillars',
      intro:
        'Structured daily routines accelerate finger independence, clean tone production, and rhythmic precision for beginners and seasoned players.',
      items: [
        {
          title: '01. Warm-Up & Posture',
          description:
            'Relaxed shoulders, balanced hand alignment, and gentle finger stretches protect stamina and produce cleaner tone.',
        },
        {
          title: '02. Tempo Control',
          description:
            'Practicing guitar strums, piano scales, and tabla cycles slowly with a metronome builds rock-solid internal timing.',
        },
        {
          title: '03. Ear Training',
          description:
            'Listening closely to intervals, chord qualities, and drum accents sharpens improvisation and ensemble playing.',
        },
        {
          title: '04. Song Repertoire',
          description:
            'Applying new techniques inside real songs keeps sessions inspiring and connects theory directly to performance.',
        },
      ],
    },
  },
  {
    page: 8,
    titleLight: 'Modern Studio',
    titleBold: 'Instruments',
    body: 'Pairing electric guitars, authentic tabla, and crisp acoustic drum kits unlocks rich sonic textures. Blending acoustic tradition with modern studio gear fuels both live performance and recording.',
  },
  {
    page: 9,
    titleLight: 'Mastering Your',
    titleBold: 'Craft',
    body: 'Every musician works through early hurdles like chord transitions, hand independence, and steady rhythm. Patient repetition, clear guidance, and focused listening turn practice into natural fluency.',
  },
  {
    page: 10,
    titleLight: 'Drums and',
    titleBold: 'Percussion',
    body: 'Acoustic drums and hand percussion supply the heartbeat that moves every listener. Combining resonant kick drums, crisp snares, bronze cymbals, and warm tabla gives music punch, groove, and lift.',
  },
  {
    page: 11,
    titleLight: 'Acoustic and',
    titleBold: 'Fusion',
    body: 'Blending warm acoustic guitar strumming, flowing piano arpeggios, and classical tabla grooves shapes a vibrant fusion sound. Traditional rhythms meet contemporary melodies inside one cohesive studio mix.',
  },
  {
    page: 12,
    titleLight: 'Electric Sound',
    titleBold: 'Design',
    body: 'Electric guitars and studio tone shaping expand a player’s sonic palette from glassy clean chords to expressive sustained leads. Balanced amplification and clean signal paths preserve every nuance of touch.',
  },
  {
    page: 13,
    titleLight: 'The Role of',
    titleBold: 'Alex Shreesh Studio',
    body: 'Alex Shreesh Studio brings together instrument learning, live arrangement, and clean studio recording—helping every guitar riff, piano chord, and tabla beat sound rich, clear, and stage-ready.',
  },
  {
    page: 14,
    titleLight: '',
    titleBold: 'Thank You',
    body: 'From the gentle pluck of a guitar string to resonant piano chords and crisp tabla rhythms, music connects us all. Keep exploring, practicing, and creating unforgettable sound with Alex Shreesh Studio.',
    buttonLabel: 'Follow Us',
  },
];

export function getSlideByPage(page: number): SlideMeta {
  return SLIDES.find((s) => s.page === page) ?? SLIDES[0];
}
