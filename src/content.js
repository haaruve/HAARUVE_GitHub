// Everything the site says and shows. To add a film, a person, a client or a kind of work, edit this file only; the
// layouts take any number of them. Then run: npm run build
export const src = (name) => `assets/${name}.webp`
// The same picture at several widths, so each screen gets one sharp enough for it and no bigger.
export const sizesOf = (name, widths) => widths.map((w) => `assets/${name}-${w}.webp ${w}w`).join(', ')

// The studio's one public number and address. Never anyone's personal ones. +91: an Indian number.
const NUMBER = '917899089966'
const EMAIL = 'haaruve.studios@gmail.com'
const MESSAGE = "Hi Haaruve, I have something in mind. I'd love to explore it with you."
export const CONTACT = {
  phone: '+91 78990 89966',
  tel: `tel:+${NUMBER}`,
  email: EMAIL,
  mailto: `mailto:${EMAIL}?subject=A%20project%20for%20Haaruve`,
  whatsapp: `https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`,
}

// Copy and images come from the live HAARUVE site (haaruve-site/index.html and site.js).
export const STORY = [
  'We believe the best work comes from bringing different minds, disciplines and perspectives together. Writers, filmmakers, designers and artists gather around each project, bringing the right expertise to every stage of the process.',
  'We work across film, branding, design and digital experiences, taking ideas from their earliest conception to final execution.',
]

// Three numbers about impact, with no project or person named. 250M+, 500K+ and 15 years are the team's own figures.
// Split into figure, unit and plus so each can be set apart; sr is what a screen reader says.
export const STATS = [
  { n: '250', unit: 'M', plus: true, label: 'Views', sr: 'More than 250 million' },
  { n: '500', unit: 'K', plus: true, label: 'Children reached', sr: 'More than 500 thousand' },
  { n: '15', label: 'Years of craft', sr: '15' },
]

// Clients, platforms and partners from the team's films, each listed once.
// Each entry: name, file in public/assets/brands, width of that PNG. Marks are white on transparent, 180px tall.
// Order matters: big names alternate with the local ones, and the smallest are only seen towards the end.
// Each file is trimmed at the sides, so the gap between any two marks is the same.
export const BRANDS = [
  // Big marks and small ones alternate; Dolby ends the list so it sits just left of Netflix as the strip loops.
  ['Netflix', 'netflix', 384], ['Prime Video', 'prime-video', 356], ['GoBrahma Productions', 'gobrahma', 305], ['Discovery Channel', 'discovery', 417], ['BMW', 'bmw', 150], ['Canon', 'canon', 437], ['Jungle Lodges and Resorts', 'jungle-lodges', 255], ['Emids', 'emids', 395], ['Sikshana Foundation', 'sikshana', 432],
  ['Scaler', 'scaler', 362], ['IMAX', 'imax', 440], ['Wild Karnataka', 'wild-karnataka', 257], ['Radio Mirchi', 'mirchi', 291], ['Government of Karnataka', 'govt-karnataka', 182], ['Australian High Commission', 'ahc', 410], ['PVR INOX', 'pvr-inox', 440], ['Museum of Solutions', 'museum-of-solutions', 243], ['Comic Con India', 'comiccon', 276],
  ['Flipkart', 'flipkart', 284], ['Mudskipper', 'mudskipper', 180], ['NCSCM', 'ncscm', 281], ['ABBS Studios', 'abbs-studios', 379], ['JSW Group', 'jsw', 290], ['Hello Tempayy', 'tempayy', 278], ['Airaa Academy', 'airaa', 270], ['PRK', 'prk', 199],
  ['Indiverse', 'indiverse', 409], ['MY20', 'my20', 315], ['Curley Street Media', 'curley', 106], ['Darkbird Films', 'darkbird', 145], ['Karnataka Forest Department', 'forest-dept', 350], ['Dolby', 'dolby', 398],
]

// The four kinds of work, with the owner's pictures and copy (Haaruve_Website_Assets.zip, December 2026; the prism and
// the film light chosen by the owner on 5 December). Each tile
// opens its picture full screen (Carousel.jsx), at #explore-<key>. The pictures are generated concepts, labelled as
// such when full screen. widths = the sizes supplied, largest last; nothing is upscaled.
export const AREAS = [
  { key: 'films', title: 'Films', line: 'Documentaries · Adventure · Originals', file: 'card-films', widths: [480, 960, 1672], pos: 'object-[70%_50%]', alt: 'Close-up of an elephant in warm light and suspended dust',
    about: 'We are drawn to stories in all their forms. The extraordinary, the everyday, the untamed and the imagined. From first spark to final frame, we take them from thought to screen.' },
  { key: 'branding', title: 'Brands & content', line: 'Brand stories · Campaigns · Social', file: 'card-brands', widths: [480, 721], pos: 'object-[58%_45%]', alt: 'Road cyclist silhouetted against the setting sun',
    about: 'Every great brand has a world of its own. We help build it. From strategy and identity to design, campaigns and content, we give brands a voice that is unmistakably theirs.' },
  { key: 'ai', title: 'AI & creative tech', line: 'Generate · Visualise · Extend', file: 'card-prism', widths: [480, 768], pos: 'object-[65%_50%]', alt: 'A glass prism on a dark surface, splitting light into colour',
    about: 'We work with the latest in AI and creative technology to push ideas further. Generative visuals, intelligent workflows and custom systems, built to turn the seemingly impossible into something you can see.' },
  { key: 'production', title: 'Production', line: 'Crew · Field · Studio · Post', file: 'card-light', widths: [480, 960, 1672], pos: 'object-[74%_50%]', alt: 'A film light with open barn doors throwing a warm beam through drifting dust',
    about: 'We take care of everything it takes to bring a project to life. People, places, equipment and timelines, from the first plan to final delivery, on shoots intimate or immense.' },
].map((a) => ({ ...a, img: `${a.file}-${a.widths.at(-1)}`, srcSet: sizesOf(a.file, a.widths) }))

// Full-screen pauses between sections: one photo edge to edge, text placed in its empty space so it never covers the subject.
// pos / box / shade are per photo: where the picture sits, where the words go, and the eased fades (.scrim in index.css)
// that darken it. stack = headline above the picture, words and button on it. tall = a portrait crop for portrait screens.
// "Explore …" buttons (#explore-<key>) travel to that tile in Horizon to horizon, open it out and open it (Sections below).
export const INTERLUDES = {
  // sky: dark words in the picture's own sky; .rider (index.css) holds the helmet clear below them on every screen.
  story: {
    img: 'final-rider-2560', srcSet: sizesOf('final-rider', [1600, 2560, 3840]), sizes: '(max-aspect-ratio: 3/2) 155vh, 100vw',
    tall: sizesOf('final-rider-portrait', [1080, 1440]), alt: 'A cyclist seen from behind, resting on a road bike and looking out over a calm sea', sky: true,
    title: 'Epic world,\nepic stories', cta: 'Explore films', href: '#explore-films',
  },
  // 1920px is the camera file's full size. The picture is moved in from the edge and its cut side melts into the black.
  production: {
    img: 'people-portrait-1920', srcSet: sizesOf('people-portrait', [1200, 1920]), sizes: '(max-aspect-ratio: 16/9) 115vh, 100vw',
    alt: 'Close portrait of an older man in a cream turban',
    pos: '!h-[62%] !left-[9%] object-left md:!h-full md:!left-[12%] [mask-image:linear-gradient(to_right,transparent,black_24%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_24%)]',
    box: 'justify-end pb-24 md:items-end md:justify-center md:pb-0 md:pr-12 lg:pr-[80px]',
    // Phones: the portrait fills the top 62% and fades into the black under it. Wider: shade from the right, dark enough
    // behind the words to keep them readable over the pale turban, clear over the face.
    shade: ['[--s:30%] [--e:62.5%] md:hidden', 'hidden [--dir:to_right] [--s:36%] [--e:76%] [--a:.9] md:block'],
    title: 'Made by people, on the ground', line: 'Some things only people can do: be there, earn trust, and wait for the light.', cta: 'Explore production', href: '#explore-production',
  },
  // The finale: the fireflies edge to edge, everything centred on them. No faces here.
  next: {
    img: 'fireflies-2048', srcSet: sizesOf('fireflies', [1200, 2048]), sizes: '(max-aspect-ratio: 16/9) 180vh, 100vw',
    alt: 'A tree lit by thousands of fireflies against a deep blue night', pos: 'object-[50%_40%]', sparks: true,
    box: 'items-center justify-center text-center [&_h2]:mx-auto [&_h2]:max-w-[14ch] [&_p]:mx-auto',
    title: 'Ready to take flight?', line: 'Every story starts as a small light. Let’s see how far yours can fly.', cta: 'Let’s find out.', href: '#contact',
  },
}

// Behance projects. `by` is what the team did on it, with no names.
// yt = YouTube id, vimeo = Vimeo id with its hash; both play in a dialog. href = opens elsewhere (no embeddable source).
// No yt, vimeo or href = the poster alone. Order set by the owner (Phase 00). tags = categories, kept for when filters return.
// Posters are 2:3. Gandhada Gudi and Wild Karnataka use their release posters; Jwala, Kali and Homecoming the originals
// published on indiverse.live (Jwala's is 4:5, so it sits whole on black: fit 'contain'). The rest are made from each
// film's own artwork.
export const FILMS = [
  { title: 'Gandhada Gudi', kind: 'Theatrical and Prime Video', tags: ['Theatrical', 'Trailers'], img: 'poster-gandhada-gudi', yt: 'UdPisHeGMQM', by: 'Trailer and film edit from assembly to picture lock, field production and camera.' },
  { title: 'Wild Karnataka', kind: 'Natural history feature', tags: ['Theatrical'], img: 'poster-wild-karnataka', yt: 'Ro9oZ8rQHxs', by: 'Field production, camera and editing.' },
  { title: 'Rooting for Roona', kind: 'Netflix documentary', tags: ['Social impact'], img: 'p-roona', yt: 'IA8GXpQDtSA', by: 'Motion graphics, through to Netflix-compliant delivery.' },
  { title: 'Jwala', kind: 'Conservation film trailer', tags: ['Social impact', 'Trailers'], img: 'p-jwala-poster', yt: 'x48abQNL110', by: 'An Indiverse Factual. A film by Amoghavarsha; executive producer Anish Andheria. In association with the Wildlife Conservation Trust, with support from SBI Foundation.' },
  { title: 'Indiverse Slate', kind: 'India’s next nature films', tags: ['Trailers'], img: 'p-indiverse', yt: 'iGtVTNZKn78', by: 'Creative and editorial lead: trailers, pitch assets and launches across six IPs.' },
  { title: 'Kali', kind: 'Short Film', tags: ['Social impact'], img: 'p-kali', yt: 'RuVnAwkuTVw' },
  { title: 'Hello Tempayy', kind: 'India product launch teaser', tags: ['Brand films', 'Trailers'], img: 'p-tempayy', yt: 'n1-MuTHsIrM' },
  { title: 'Nothing On My Mind', kind: 'Australian HC film', tags: ['Social impact'], img: 'p-nothing-on-my-mind', yt: 'd1E7w6CpUAA' },
  { title: 'Homecoming Trailer', kind: 'Installation at MuSo', tags: ['Brand films'], img: 'p-homecoming-poster', yt: 'rQHJdOR5eCY', by: 'Creative lead and edit on the museum’s flagship film.' },
  { title: 'Madagascar Film', kind: 'Canon India brand film', tags: ['Brand films'], img: 'p-madagascar', yt: 'z-A1N44HVJM', by: 'Edit and colour grade, end to end.' },
  // The owner's nine approved posters (HAARUVE_Abstract_Final_9_Posters.zip): 600x900 as supplied, plus a 360px copy
  // for small screens. full = the supplied width.
  { title: 'Emids - Corporate Anthem', kind: 'Corporate music video', img: 'f-emids', full: 600, yt: 'R6XR3h5ccmo' },
  { title: 'Jungle Lodges - Sharavathi', kind: 'Tourism Commercial', img: 'f-sharavathi', full: 600, yt: 'VX0RC288Fhs' },
  { title: 'Jungle Lodges - Bhadra', kind: 'Tourism Commercial', img: 'f-bhadra', full: 600, yt: '-93mJ18LnR0' },
  { title: 'A Coast for Us - NCSCM', kind: 'Impact Music Video', img: 'f-a-coast-for-us', full: 600, yt: 'ofuajZK8zCM' },
  { title: 'Fringeford Film', kind: 'Resort advertisement', img: 'f-fringeford', full: 600, yt: 'l9i8UJAZckE' },
  { title: 'Airaa - School Film', kind: 'Educational orientation film', img: 'f-airaa', full: 600, yt: 'Fp-rWbk8BDc' },
  // Vimeo gives no embed details for this one, so it opens on Vimeo instead of playing in the page.
  { title: 'Shikshana Film', kind: 'Social Impact Film', img: 'f-shikshana-foundation', full: 600, href: 'https://vimeo.com/1252631910?share=copy' },
  { title: 'BMW X5 Film', kind: 'Concept Film', img: 'f-bmw-x5', full: 600, yt: '1EuNPZW7iNU' },
  // Thumbnail laid out vertically from the owner's landscape artwork.
  { title: 'Flipkart Big Billion Day', kind: 'Event Launch', img: 'f-flipkart', full: 600, yt: 'FeL-PvwBcuc' },
]

export const WORK = [
  { title: 'MY20', kind: 'Agentic workflow', img: 'w-my20', yt: 'SnRPzGJTF3c', brief: 'What does the future of human health look like? A Bengaluru-based entrepreneur sets out to answer that question, rethinking nutrition through the lens of personalised gut health.' },
  { title: 'Srishti', kind: 'Music video', img: 'w-srishti', yt: 'Ag0Z_eT7cVM', brief: 'Five elements shape the world as we know it: Akasha, Vayu, Agni, Apah and Prithvi. This music video explores their connection through the language of human movement, bringing the elements together in an expression of art.' },
  { title: 'Arcform', kind: 'Advertisement', img: 'w-arcform', brief: 'In a world where AI is often seen as a threat, what if it could help us solve some of the world’s most complex challenges? From medical innovation and robotics to architecture and engineering, Arcform brings together specialised data and advanced technologies to tackle problems across industries.' },
  { title: 'Bhakthi Taranga - Rishab Shetty', kind: 'Film edit', img: 'p-bhakti', yt: 'yqnuwCziY3U', by: 'Edit of an evening of Rama Bhajane and Yakshagana.' },
]

// Shown only when "See more" is pressed. Titles, descriptions and links as on the earlier version of the site.
export const MORE = [
  // Frame from the film itself; role as listed in its end credits.
  { title: 'Yuva Dasara', kind: 'Film for Govt of Karnataka', img: 'w-yuva-dasara', yt: 'DqYms3G9NUI', brief: 'A celebration of Karnataka, its people and its cultural spirit. Commissioned by the Government of Karnataka, this film captures the scale, preparation and collective effort behind Yuva Dasara, one of the state’s most vibrant celebrations.', by: 'Post-production lead and edit.' },
  { title: 'Happy Birthday Rishab Shetty', kind: 'Birthday tribute', img: 'p-rishab-birthday', full: 600, yt: 'B1fumuzxpaQ', brief: 'A tribute film celebrating the actor and filmmaker Rishab Shetty on his birthday in 2026.' },
]

// The founders: name, craft, one paragraph. Words from the owner’s brief (6 December);
// Ankith's detail is the line from the earlier site. The photographs
// are the originals, shown in black and white; pos keeps each face in the 4:5 frame.
export const TEAM = [
  { name: 'Akshay Pai', img: 'team-akshay', width: 976,
    bio: 'Filmmaker, systems thinker and endlessly curious technophile. A fascination for how things work. A soft spot for cows.', craft: ['Editorial Lead', 'Post-Production Supervisor'] },
  { name: 'Ankith JK', img: 'team-ankith', width: 852, pos: 'object-[62%_50%]',
    bio: 'Turns ambitious ideas into reality, with resourcefulness, technical expertise and an instinct for adventure. Doesn’t remember anything, but never fails to do everything.', craft: ['Production', 'Filmmaking', 'Specialist Cinematography'] },
  { name: 'Aadya', img: 'team-aadya', width: 900, pos: 'object-[60%_30%]',
    bio: 'A writer and visual thinker who finds connections in unexpected places. Collects shells, loves books and believes in fairytales.', craft: ['Writing', 'Creative Strategy', 'Design'] },
]

// People we admire and make things with, project by project: not staff. Credits checked against the HAARUVE About
// deck and public sources on 6 December. credits = [label, value]. Add `img` and `width` when a photo arrives.
export const ASSOCIATES = [
  { name: 'Pratheek Shetty', role: 'Director', img: 'assoc-pratheek', width: 684,
    line: 'Rhythm, emotion and the human heart of a story.',
    work: 'Kantara · 777 Charlie · Gandhada Gudi', award: 'State Film Award, Best Editor' },
  { name: 'Sudeep Elamon', role: 'Cinematographer', img: 'assoc-sudeep', width: 679,
    line: 'Intimacy within spectacle.',
    work: 'Ayyappanum Koshiyum · Jana Gana Mana · Madharaasi', award: 'SIIMA Award, Best Cinematographer' },
  { name: 'Nithya Narayanan', role: 'Media and content strategist', img: 'assoc-nithya', width: 600,
    line: 'Two decades shaping stories across media.',
    work: 'Discovery · BBC · Sony BBC Earth · Asianet' },
  { name: 'Ajaneesh Loknath', role: 'Music composer', img: 'assoc-ajaneesh', width: 408,
    line: 'Music that gives a story its pulse.',
    work: 'Ulidavaru Kandanthe · Kirik Party · Kantara', award: 'State Film Award, Best Music Director' },
]
