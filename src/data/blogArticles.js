import deepCleanRoomImg from '../assets/IMG3.png';
import wiringSignsImg from '../assets/wiring.png';
import fridgeNoiseImg from '../assets/NoisyFridge.png';
import bathroomCleanImg from '../assets/bathroomclean.png';
import sofaCareImg from '../assets/sofaandcarpetcare.png';
import kitchenCleanImg from '../assets/cleaning.png';
import plumbingWorkImg from '../assets/IMG2.png';
import acRepairImg from '../assets/IMG6.png';

export const blogCategories = [
  'All Articles',
  'Cleaning',
  'Electrical',
  'Plumbing',
  'Appliances',
  'Home Care',
  'Safety',
  'Tips',
];

export const featuredBlogSlug = 'deep-clean-your-home-room-by-room';

export const blogArticles = [
  {
    slug: 'deep-clean-your-home-room-by-room',
    breadcrumb: 'Deep Clean',
    badge: 'FEATURED',
    title: 'Deep Clean Your Home, Room by Room',
    author: 'Ecohomely Team',
    date: '24 Nov 2026',
    category: 'Cleaning',
    categoryLabel: 'Home Care Guides',
    readTime: '5 min read',
    shortReadTime: '5 min',
    tags: ['Deep Cleaning', 'Visakhapatnam', 'Cleaning'],
    bottomTags: ['Deep Cleaning', 'Home Care', 'Visakhapatnam'],
    filterTags: ['Cleaning', 'Home Care', 'Tips'],
    excerpt:
      'Dust, humidity, and busy weeks add up fast in a Vizag home. This room-by-room guide breaks the whole deep clean into short, clear steps — what to clean first, which tools actually help, and how to keep every room fresh without giving up your whole weekend.',
    img: deepCleanRoomImg,
    imgAlt: 'Ecohomely cleaning specialists deep cleaning a bright home interior',
    guideTitle: 'Deep Cleaning Guide',
    guideIntro:
      'A deep clean is not a bigger version of your daily tidy-up; it is a slow, room-by-room reset: the corners, the fans, the grout, and the crevices you walk past every day. In a Visakhapatnam home, dust and humidity settle fast, so work top to bottom, one room at a time, and finish each room before you start the next.',
    sectionsBeforeImages: [
      {
        heading: 'Kitchen',
        paragraphs: [
          'Start at the top. Wipe the exhaust fan and the tops of cabinets first, so dust falls onto surfaces you have not cleaned yet. Degrease the hob, the chimney filter, and the tiles behind the stove — in most Vizag kitchens, soaking in hot water makes half of it lift.',
          'Empty the fridge, wipe the shelves with warm water and a little vinegar, and throw out anything past its date. Finish with the sink: scrub it, run hot water, and wipe the taps dry so water marks do not show once the water settles.',
        ],
      },
    ],
    inlineImages: [
      {
        src: kitchenCleanImg,
        alt: 'Ecohomely professionals deep cleaning living room and kitchen surfaces',
      },
      {
        src: plumbingWorkImg,
        alt: 'Ecohomely technician checking bathroom sink fittings and plumbing',
      },
    ],
    sectionsAfterImages: [
      {
        heading: 'Bathroom',
        paragraphs: [
          'Spray the tiles, shower head, and taps and let the cleaner sit for ten minutes while you clean the mirror and the cabinet. Hard water leaves white marks on most bathroom fittings, so a descaling wipe once a month saves a lot of scrubbing later.',
          'Scrub the grout lines, the drain cover, and the corners behind the commode. Rinse well, squeegee the glass if you have a shower enclosure, dry the floor with a mop, then leave the exhaust fan on for half an hour so the room dries fully.',
        ],
      },
      {
        heading: 'Living Room',
        paragraphs: [
          'Dust the ceiling fan and the tops of shelves and photo frames first, then the TV unit and the sofa: vacuum the cushions and under them, where crumbs and dust collect for weeks.',
          'Wipe the window tracks, curtain rods, and door handles, and wash the curtains if they have not been washed in a season. Open the windows for an hour — the sea breeze helps, but it also brings dust back in, so close up once the room smells fresh.',
        ],
      },
      {
        heading: 'Bedroom',
        paragraphs: [
          'Wash the bedsheets, pillow covers, and curtains, and vacuum the mattress on both sides. Dust the wardrobe tops and the headboard, and wipe the bedside tables and the lamp shades.',
          'Clear one drawer at a time and keep only what you use; a deep clean is also a good time to set aside clothes and books to donate or give away. Finish by mopping the floor and letting the room air for a while before you make the bed.',
        ],
      },
    ],
    checklistTitle: 'Your Deep-Clean Checklist',
    checklist: [
      'Wipe fans, lights and tops of cupboards first',
      'Degrease the hob, chimney filter and kitchen tiles',
      'Descale taps and shower heads, scrub grout lines',
      'Vacuum sofas, mattresses and under the beds',
      'Wash curtains, bedsheets and pillow covers',
      'Mop corners, tracks and balconies last',
    ],
    closingNote:
      'Done right, a deep clean takes most of a day, and the house stays fresh for weeks, not hours. If a room feels too big to finish alone, book a professional deep clean on the Ecohomely app and let a trained team handle the heavy work while you enjoy the result.',
  },
  {
    slug: 'deep-clean-your-home',
    breadcrumb: 'Deep Clean',
    title: 'Deep Clean Your Home',
    author: 'Ecohomely Team',
    date: '29 Nov 2026',
    category: 'Cleaning',
    categoryLabel: 'Home Care Guides',
    readTime: '5 min read',
    shortReadTime: '5 min',
    tags: ['Cleaning', 'Home Care', 'Visakhapatnam'],
    bottomTags: ['Cleaning', 'Home Care', 'Visakhapatnam'],
    filterTags: ['Cleaning', 'Home Care'],
    excerpt:
      'Dust and humidity add up fast — a simple, room-by-room guide for homes.',
    img: deepCleanRoomImg,
    imgAlt: 'Ecohomely deep cleaning specialists in living room',
    guideTitle: 'Room-by-Room Reset',
    guideIntro:
      'Consistent deep cleaning keeps coastal humidity, fine dust, and kitchen grease from settling permanently into tiles, fabrics, and vents.',
    sectionsBeforeImages: [
      {
        heading: 'Declutter & Dust High Surfaces',
        paragraphs: [
          'Clear countertops and shelves before opening cleaning bottles. Work from ceiling fans and curtain pelmets downward so falling dust gets swept once at the end.',
          'Use slightly damp microfiber cloths for painted walls and switchboards so dust traps cleanly instead of floating back into the room.',
        ],
      },
    ],
    inlineImages: [
      { src: kitchenCleanImg, alt: 'Ecohomely team wiping kitchen surfaces' },
      { src: sofaCareImg, alt: 'Technician vacuuming sofa upholstery' },
    ],
    sectionsAfterImages: [
      {
        heading: 'Floors, Tracks & Ventilation',
        paragraphs: [
          'Vacuum window sliding tracks and sofa crevices before mopping floors with a mild disinfectant solution.',
          'Air out bathrooms and kitchens with exhaust fans running for 20 minutes after washing.',
        ],
      },
    ],
    checklistTitle: 'Quick Home Deep-Clean Checklist',
    checklist: [
      'Declutter rooms and clear countertops first',
      'Dust ceiling fans, vents and upper shelves',
      'Vacuum sofa cushions, rugs and window tracks',
      'Disinfect high-touch handles and switch plates',
      'Mop floors and dry wet zones thoroughly',
    ],
    closingNote:
      'Need help finishing a full-home reset before guests arrive? Compare verified cleaning teams in the Ecohomely app.',
  },
  {
    slug: 'wiring-warning-signs',
    breadcrumb: 'Electrical Safety',
    title: 'Wiring Warning Signs',
    author: 'Ecohomely Team',
    date: '24 Nov 2026',
    category: 'Electrical',
    categoryLabel: 'Safety Guides',
    readTime: '4 min read',
    shortReadTime: '4 min',
    tags: ['Electrical', 'Safety', 'Visakhapatnam'],
    bottomTags: ['Electrical', 'Safety', 'Home Care'],
    filterTags: ['Electrical', 'Safety'],
    excerpt:
      'Flickering lights, warm sockets, and tripping breakers you never should ignore.',
    img: wiringSignsImg,
    imgAlt: 'Ecohomely electrician inspecting wall switchboard wiring',
    guideTitle: 'Spotting Electrical Hazards Early',
    guideIntro:
      'Electrical faults rarely happen without warning. Loose terminal screws, overloaded sockets, and aging insulation give subtle clues weeks before a short circuit.',
    sectionsBeforeImages: [
      {
        heading: 'Warm Sockets & Buzzing Switches',
        paragraphs: [
          'A wall plate or plug top that feels noticeably warm to the touch signals high resistance or loose wiring behind the socket.',
          'Never ignore faint crackling sounds or a fishy/burnt plastic smell near distribution boards, geyser switches, or AC power points.',
        ],
      },
    ],
    inlineImages: [
      { src: wiringSignsImg, alt: 'Electrician checking switchboard connections' },
      { src: acRepairImg, alt: 'Technician inspecting wall appliance electrical load' },
    ],
    sectionsAfterImages: [
      {
        heading: 'Frequent MCB Trips & Flickering',
        paragraphs: [
          'If a breaker trips repeatedly when your geyser, iron, or microwave turns on, avoid forcing the switch back up without inspecting the load.',
          'Dimming lights when heavy appliances start can point to loose neutral wiring or undersized cables that need a licensed electrician.',
        ],
      },
    ],
    checklistTitle: 'Electrical Safety Checklist',
    checklist: [
      'Test residual current / RCCB trip button every 3 months',
      'Keep heavy appliances on dedicated 16A sockets',
      'Replace cracked switch plates or loose plugs promptly',
      'Avoid daisy-chaining extension boards for heaters or ACs',
      'Book a certified electrician for any burning odor or sparks',
    ],
    closingNote:
      'For safe switchboard inspections, MCB upgrades, and earthing checks, connect directly with verified local electricians on Ecohomely.',
  },
  {
    slug: 'noisy-fridge-read-this',
    breadcrumb: 'Appliance Care',
    title: 'Noisy Fridge? Read This',
    author: 'Ecohomely Team',
    date: '19 Nov 2026',
    category: 'Appliances',
    categoryLabel: 'Appliance Care',
    readTime: '4 min read',
    shortReadTime: '4 min',
    tags: ['Appliances', 'Tips', 'Visakhapatnam'],
    bottomTags: ['Appliances', 'Tips', 'Home Care'],
    filterTags: ['Appliances', 'Tips'],
    excerpt:
      'Weird fridge sounds, frost build-up, and quick checks before you call.',
    img: fridgeNoiseImg,
    imgAlt: 'Ecohomely appliance technician diagnosing electronics',
    guideTitle: 'Understanding Refrigerator Noises',
    guideIntro:
      'Modern refrigerators hum softly during cooling cycles, but loud rattling, clicking, or whistling usually points to airflow blockages, leveling issues, or dusty condenser coils.',
    sectionsBeforeImages: [
      {
        heading: 'Rattling & Vibrating Sounds',
        paragraphs: [
          'First check whether the fridge is sitting evenly on all four feet and whether glass bottles inside the door racks are clinking together.',
          'Leave at least 3–4 inches of clearance behind the cabinet so warm air can escape and pipes do not vibrate against the wall.',
        ],
      },
    ],
    inlineImages: [
      { src: fridgeNoiseImg, alt: 'Appliance specialist checking internal board' },
      { src: acRepairImg, alt: 'Technician cleaning cooling unit filter' },
    ],
    sectionsAfterImages: [
      {
        heading: 'Clicking, Frost & Fan Noise',
        paragraphs: [
          'Ice build-up around the freezer fan blades creates a rhythmic whirring sound that grows louder whenever the compressor runs.',
          'If you hear repeated relay clicks every few minutes without cooling, switch off the unit and book a technician to check the compressor starter.',
        ],
      },
    ],
    checklistTitle: 'Quick Appliance Check Checklist',
    checklist: [
      'Verify the appliance stands level on a firm floor',
      'Leave rear ventilation clearance from the wall',
      'Vacuum dust from rear or bottom condenser coils',
      'Check rubber door gaskets for airtight sealing',
      'Book an appliance specialist if clicking persists',
    ],
    closingNote:
      'Avoid costly compressor damage by catching early airflow or relay faults — browse verified appliance technicians in the Ecohomely app.',
  },
  {
    slug: 'bathroom-deep-clean',
    breadcrumb: 'Bathroom Clean',
    title: 'Bathroom Deep Clean',
    author: 'Ecohomely Team',
    date: '14 Nov 2026',
    category: 'Cleaning',
    categoryLabel: 'Home Care Guides',
    readTime: '5 min read',
    shortReadTime: '5 min',
    tags: ['Cleaning', 'Plumbing', 'Visakhapatnam'],
    bottomTags: ['Cleaning', 'Plumbing', 'Home Care'],
    filterTags: ['Cleaning', 'Plumbing'],
    excerpt:
      'Tiles, fittings, and hard water — a deep clean that makes the bathroom feel new.',
    img: bathroomCleanImg,
    imgAlt: 'Ecohomely specialist scrubbing bathroom wall tiles',
    guideTitle: 'Hard-Water & Grout Restoration',
    guideIntro:
      'Hard water stains and soap scum dull chrome taps and darken tile grout quickly. The right sequence lifts buildup without scratching glass or brass finishes.',
    sectionsBeforeImages: [
      {
        heading: 'Pre-Soak Tiles & Chrome Fittings',
        paragraphs: [
          'Apply a non-abrasive descaling cleaner onto shower heads, mixers, and glass partitions and let it sit for 10 minutes before scrubbing.',
          'Avoid harsh acid cleaners on stainless steel or plated taps — they strip protective coatings and cause permanent pitting.',
        ],
      },
    ],
    inlineImages: [
      { src: bathroomCleanImg, alt: 'Scrubbing bathroom tiles and shower fittings' },
      { src: plumbingWorkImg, alt: 'Checking basin trap and tap fittings' },
    ],
    sectionsAfterImages: [
      {
        heading: 'Drains, Exhaust & Dry Finish',
        paragraphs: [
          'Lift drain covers to clear trapped hair and flush with warm water, then wipe mirrors and vanity corners dry with a lint-free cloth.',
          'Keep exhaust fans clean and running for 20–30 minutes after showers to discourage mildew in grout joints.',
        ],
      },
    ],
    checklistTitle: 'Bathroom Reset Checklist',
    checklist: [
      'Descale shower heads, taps and wall mixers gently',
      'Scrub tile grout lines and floor corners',
      'Clear drain traps and test basin flow',
      'Wipe mirrors, glass partitions and cabinets dry',
      'Clean exhaust fan blades for proper airflow',
    ],
    closingNote:
      'Want sparkling tiles and scale-free fittings without spending your Sunday scrubbing? Book a bathroom deep clean on Ecohomely.',
  },
  {
    slug: 'sofa-carpet-care',
    breadcrumb: 'Sofa & Carpet',
    title: 'Sofa & Carpet Care',
    author: 'Ecohomely Team',
    date: '10 Nov 2026',
    category: 'Home Care',
    categoryLabel: 'Home Care Guides',
    readTime: '4 min read',
    shortReadTime: '4 min',
    tags: ['Home Care', 'Cleaning', 'Tips'],
    bottomTags: ['Home Care', 'Cleaning', 'Tips'],
    filterTags: ['Home Care', 'Cleaning', 'Tips'],
    excerpt:
      'Stain removal and deep fabric cleaning for sofas and carpets in daily use.',
    img: sofaCareImg,
    imgAlt: 'Technician foam cleaning a grey fabric sofa',
    guideTitle: 'Keeping Upholstery Fresh',
    guideIntro:
      'Sofas and carpets trap dust mites, food crumbs, and coastal moisture deep inside cushions. Gentle routine care prevents odors and keeps upholstery colors bright.',
    sectionsBeforeImages: [
      {
        heading: 'Blot Spills, Never Scrub',
        paragraphs: [
          'When coffee or juice spills, press a clean white microfiber towel vertically to absorb moisture instead of rubbing sideways into the weave.',
          'Test any mild upholstery cleaner on a hidden back corner before treating visible seat cushions.',
        ],
      },
    ],
    inlineImages: [
      { src: sofaCareImg, alt: 'Foam extraction cleaning on living room sofa' },
      { src: deepCleanRoomImg, alt: 'Vacuuming living room fabric and cushions' },
    ],
    sectionsAfterImages: [
      {
        heading: 'Weekly Vacuum & Dry Extraction',
        paragraphs: [
          'Use a crevice nozzle along cushion seams and armrests once a week to lift abrasive grit before it wears down fabric.',
          'In humid weather, opt for low-moisture foam extraction and keep fans running until cushions are completely dry.',
        ],
      },
    ],
    checklistTitle: 'Upholstery Care Checklist',
    checklist: [
      'Blot fresh spills promptly with a dry white cloth',
      'Vacuum cushion seams and undersides weekly',
      'Rotate reversible cushions for even wear',
      'Use low-moisture shampooing during humid months',
      'Dry fabrics thoroughly with cross-ventilation',
    ],
    closingNote:
      'Book specialized sofa shampooing and carpet extraction professionals directly through the Ecohomely app.',
  },
  {
    slug: 'kitchen-deep-clean',
    breadcrumb: 'Kitchen Clean',
    title: 'Kitchen Deep Clean',
    author: 'Ecohomely Team',
    date: '05 Nov 2026',
    category: 'Cleaning',
    categoryLabel: 'Home Care Guides',
    readTime: '5 min read',
    shortReadTime: '5 min',
    tags: ['Cleaning', 'Safety', 'Visakhapatnam'],
    bottomTags: ['Cleaning', 'Home Care', 'Safety'],
    filterTags: ['Cleaning', 'Home Care', 'Safety'],
    excerpt:
      'Oil film, grease, and stains — how to give your kitchen a fresh start, step by step.',
    img: kitchenCleanImg,
    imgAlt: 'Ecohomely professionals sanitizing kitchen cabinets and counters',
    guideTitle: 'Grease-Free Kitchen Guide',
    guideIntro:
      'Daily Indian cooking leaves fine oil mist across chimney baffles, upper cabinet doors, and backsplash tiles. Cleaning top-to-bottom clears sticky residue in half the effort.',
    sectionsBeforeImages: [
      {
        heading: 'Degrease Chimney & Backsplash First',
        paragraphs: [
          'Soak removable chimney mesh or baffle filters in hot water with dish soap and baking soda for 20 minutes to dissolve baked-on oil.',
          'Wipe upper cabinet tops and exhaust vents before touching prep counters so loosened dust never lands on sanitized stone.',
        ],
      },
    ],
    inlineImages: [
      { src: kitchenCleanImg, alt: 'Degreasing kitchen cabinets and stone counter' },
      { src: plumbingWorkImg, alt: 'Inspecting kitchen sink drain and tap' },
    ],
    sectionsAfterImages: [
      {
        heading: 'Stove, Sink & Storage Reset',
        paragraphs: [
          'Keep gas burner brass ports dry and clear before reassembling so flames stay blue and soot-free.',
          'Finish by disinfecting cutting boards, wiping refrigerator gaskets, and flushing the sink drain with hot water.',
        ],
      },
    ],
    checklistTitle: 'Kitchen Deep-Clean Checklist',
    checklist: [
      'Soak chimney baffle filters in hot soapy water',
      'Degrease backsplash tiles and upper cabinet doors',
      'Clean gas hob burners and dry ports completely',
      'Wipe fridge shelves, seals and microwave interior',
      'Sanitize countertops and flush sink drains',
    ],
    closingNote:
      'Want a spotless, grease-free kitchen without harsh fumes? Compare verified deep-cleaning teams on Ecohomely.',
  },
];

export function getBlogArticleBySlug(slug) {
  return (
    blogArticles.find((article) => article.slug === slug) ?? blogArticles[0]
  );
}
