export const WHATSAPP = "33663919362";

export const wa = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const SOCIAL = {
  instagram: "https://www.instagram.com/taofitcoaching/",
  youtube: "https://www.youtube.com/channel/UCd66vIQXe7dS6-bspFTHe_Q",
  facebook: "https://www.facebook.com/Taofitcoaching/",
  maps: "https://www.google.com/maps/place/Yi+Quan+%26+Qi+Gong+Bali+-+Taofitcoaching/@-8.6589725,115.1468965,15z",
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "disciplines", label: "Disciplines" },
  { id: "retreat", label: "Retreat" },
  { id: "classes", label: "Classes" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const PILLARS = [
  {
    title: "Health & well-being",
    text: "Release stress and tiredness, strengthen immunity and the body’s own self-regulation.",
  },
  {
    title: "Know yourself",
    text: "Modern readings of classical Chinese martial arts for authentic self-development.",
  },
  {
    title: "Strength & self-defence",
    text: "Strength, stamina, agility, fast reactions and very fine coordination.",
  },
];

export const TITLES = [
  { t: "European Kung Fu Champion", y: "2006" },
  { t: "European Tai Chi Chuan Champion & Best Stylist", y: "2009" },
  { t: "French Tai Chi Chuan Champion", y: "2008" },
  { t: "French Yi Quan Champion", y: "2003 – 2008" },
  { t: "Internal champion, Chinese Martial Arts tournament", y: "2006" },
  { t: "Black belt, state-certified instructor", y: "Kung Fu & Qi Gong" },
];

export const CERTS = [
  { name: "cert-wushu", alt: "Chinese Wushu Association", r: 1 },
  { name: "cert-yiquan", alt: "Yi Quan association", r: 1 },
  { name: "cert-faemc", alt: "FAEMC – Fédération des arts énergétiques et martiaux chinois", r: 1 },
  { name: "cert-europa", alt: "Europa Tai Chi", r: 1.9 },
  { name: "cert-ministere", alt: "Ministère des Sports", r: 2.4 },
];

export type Discipline = {
  key: string;
  name: string;
  img: string;
  alt: string;
  seal: string;
  sealAlt: string;
  lead: string;
  text: string;
  points: string[];
  pos?: string;
};

export const DISCIPLINES: Discipline[] = [
  {
    key: "yiquan",
    name: "Yi Quan",
    img: "yiquan",
    alt: "Lucas Galliot guiding a student’s Yi Quan structure beside the yin-yang board in his Bali studio",
    seal: "seal-yiquan",
    sealAlt: "The Yi ideogram between two dragons",
    lead: "The way of harmony of body and mind.",
    text: "Created by Wang Xiang Zhai, Yi Quan joins meditation, Qi Gong, Tai Chi and boxing into one method for health, mindfulness and combat.",
    points: ["Standing posture (Zhan Zhuang)", "Testing strength (Shi Li)", "Emitting force (Fa Li)", "Pushing hands (Tui Shou)"],
    pos: "50% 42%",
  },
  {
    key: "qigong",
    name: "Qi Gong",
    img: "qigong",
    alt: "Lucas Galliot practising Qi Gong on the rocks by the ocean in Bali",
    seal: "seal-qigong",
    sealAlt: "Yin and yang symbol",
    lead: "Yang Sheng Zhuang Qi Gong, for health and longevity.",
    text: "Studied in China for over 2000 years. It calms the nervous system, lowers stress and blood pressure, and improves posture and immunity.",
    points: ["Posture", "Meditation & mental imagery", "Natural breath regulation", "Slow movement"],
    pos: "60% 45%",
  },
  {
    key: "kungfu",
    name: "Kung Fu Wu Shu",
    img: "kungfu",
    alt: "High kick on a cliff above the ocean in Bali",
    seal: "seal-kungfu",
    sealAlt: "Kung Fu and Wu Shu written in Chinese calligraphy",
    lead: "Accomplishment through long, rigorous practice.",
    text: "Kung Fu is the time it takes to master an art. Wu Shu is the martial art that opposes violence, for the union of body and mind.",
    points: ["Self-defence", "Health & well-being", "Study of nature’s principles", "Strength of character"],
    pos: "50% 40%",
  },
];

export const RETREAT_INCLUDES = [
  "Daily training with Lucas",
  "Private apartment",
  "Therapeutic massage",
  "Sauna, cold plunge & beach club",
];

export const PRACTICE_GAINS = [
  "Structural alignment",
  "Nervous system balance",
  "Whole-body strength",
  "Deeper, slower breath",
];

export const FLOW = [
  {
    img: "flow-reset",
    title: "Foundation Reset",
    alt: "Qigong standing meditation in Bali focusing on grounding",
    pos: "22% 40%",
    points: ["Posture realignment", "Natural breath awareness", "Nervous system regulation"],
  },
  {
    img: "flow-structure",
    title: "Internal Strength & Structure",
    alt: "Qi Gong posture alignment during a private retreat in Bali",
    pos: "50% 35%",
    points: ["Standing meditation", "Slow power movement", "Structural alignment"],
  },
  {
    img: "flow-power",
    title: "Flow, Power & Integration",
    alt: "Morning Qigong flow practice in Bali",
    pos: "45% 35%",
    points: ["Fluid movement", "Natural power", "Emotional regulation"],
  },
];

export const PATHS = [
  {
    img: "path-mastery",
    name: "Mastery Retreat",
    days: "6 days",
    price: "$2,690",
    text: "The most complete format: internal training, martial development and full nervous system reset.",
    alt: "Lucas Galliot demonstrating internal power on the Bali coast",
  },
  {
    img: "path-yinyang",
    name: "Yin Yang Intensive",
    days: "3 days",
    price: "$1,790",
    text: "Internal practice with guided martial sessions, for rapid structural progress.",
    alt: "Structural alignment and rooting practice by the ocean in Bali",
  },
  {
    img: "path-immersion",
    name: "Qi Gong Immersion",
    days: "6 days",
    price: "$2,190",
    text: "Deep internal training: standing meditation, slow movement and breath, without martial work.",
    alt: "Qigong flow movement on the Bali coastline",
  },
  {
    img: "path-reset",
    name: "Qi Gong Reset",
    days: "3 days",
    price: "$1,490",
    text: "A gentle first experience to release tension and restore nervous system balance.",
    alt: "Gentle Qigong movement by the sea in Bali",
  },
];

export const PRACTICES = [
  {
    img: "practice-zhan",
    title: "Standing Meditation",
    sub: "Zhan Zhuang",
    text: "Stillness and precise posture build alignment, calm and whole-body strength.",
    alt: "Hands in a Zhan Zhuang standing posture",
  },
  {
    img: "practice-shili",
    title: "Slow Power Movement",
    sub: "Shi Li",
    text: "Standing strength begins to move: slow, elastic and connected.",
    alt: "Slow power movement with open arms in a Bali rice field",
  },
  {
    img: "practice-breath",
    title: "Natural Breath Training",
    sub: "Breath",
    text: "Slower, deeper, more efficient breathing for recovery and performance.",
    alt: "Natural breath training with open chest in a Bali rice field",
  },
];

export const SCHEDULE = [
  {
    when: "Sunday arrival, Monday start",
    text: "Arrive and rest. Monday opens with orientation, posture principles and your first guided practice.",
  },
  {
    when: "Mornings, 8:30 – 12:00",
    text: "Standing meditation, structural alignment, intention work and natural breath in the private studio.",
  },
  {
    when: "Afternoons",
    text: "Mastery and Yin Yang guests train 90-minute martial sessions. Everyone enjoys sauna, hot bath, cold plunge and beach club.",
  },
  {
    when: "Evenings",
    text: "Kept spacious for integration, recovery and the simple pleasure of Bali.",
  },
];

export const STAY = [
  { key: "suom", img: "stay-suom", w: [640, 1100], title: "Premium apartment at SUOM", text: "Private balcony bathtub, rooftop infinity pool, five minutes’ walk to the studio.", alt: "Bright bedroom at SUOM in Bali with a bathtub on the balcony" },
  { key: "studio", img: "stay-studio", w: [480, 800], title: "TaoFit studio, Berawa", text: "150 m² wooden space for Yi Quan & Qi Gong.", alt: "TaoFit studio in Berawa with a Bagua yin yang symbol" },
  { key: "meals", img: "stay-meals", w: [480, 800], title: "Fresh meals", text: "Breakfast and lunch by our chef. Vegan options.", alt: "Guests sharing a healthy meal in the garden" },
  { key: "spa", img: "stay-spa", w: [480, 800], title: "Alma Spa massage", text: "90-minute therapeutic bodywork.", alt: "Therapeutic back massage" },
  { key: "nuhuman", img: "stay-nuhuman", w: [480, 800], title: "Nu Human recovery", text: "Sauna, hot bath and cold plunge with sea views.", alt: "Cold plunge bath and sauna at Nu Human" },
  { key: "beach", img: "stay-beach", w: [480, 800], title: "Morabito Beach Club", text: "Direct ocean access and retreat runs.", alt: "Sunset loungers at Morabito Beach Club" },
  { key: "gym", img: "stay-gym", w: [480, 800], title: "Martial arts space", text: "Mats, bags and strength equipment.", alt: "Warm-up before Kung Fu training at Nu Human" },
];

export const CLASSES = [
  {
    name: "Personal training",
    text: "One to one with Lucas in his fully equipped studio in Berawa, Canggu.",
    rows: [
      ["1 h 30", "150 USD"],
      ["4 × 1 h 30 a month", "570 USD"],
      ["8 × 1 h 30 a month", "1,100 USD"],
    ],
    msg: "Hello Lucas, I would like to book personal training in Bali.",
  },
  {
    name: "Online coaching",
    text: "A private class on Zoom or Skype, from the comfort of your home.",
    rows: [
      ["1 h", "120 USD"],
      ["4 × 1 h a month", "450 USD"],
      ["8 × 1 h a month", "900 USD"],
    ],
    msg: "Hello Lucas, I would like to book online coaching.",
  },
];

export const CLASS_INCLUDES = ["Strength & core", "Energy flow", "Your own goals", "Stress release", "Free e-books online"];

// ratio = photo width / height × 1.1 (room for the gentle zoom); used for responsive sizes.
export const REVIEWS = [
  { img: "rev-alain", w: [480, 760, 1125], ratio: 0.98, name: "Alain Robert", role: "Free solo climber", quote: "Big thanks to Lucas who initiated me to Qi Gong. An amazing experience for mastering my emotions. A must do in an amazing surrounding such as Bali." },
  { img: "rev-melissa", w: [480, 760, 1200], ratio: 0.83, name: "Melissa Drazenovic", role: "Mastery Retreat guest", quote: "Starting from scratch, this experience has been crucial. Internal work in the morning and external work in the afternoon developed my mind and body. Lucas is a reflection of the practice he teaches, energetic and calm." },
  { img: "rev-othman", w: [480, 760, 1125], ratio: 1.12, name: "Othman Choufani", role: "Big wave rider", quote: "I had amazing classes of Yi Quan with Lucas. The taofitcoaching method helps me focus on my big wave preparations." },
  { img: "rev-anthony", w: [480, 760, 1279], ratio: 0.83, name: "Anthony Lyneham", role: "Australian soccer coach", quote: "An absolutely amazing teacher. Lucas has been fantastic in my recovery after a hip replacement and two hernias." },
  { img: "rev-jc", w: [480, 900, 1600], ratio: 1.65, name: "Jean-Christophe Conticello", role: "Founder & CEO, Wemanity Group", quote: "Very clear explanations, great sensitivity, wonderful mindset, very knowledgeable and responsive. I recommend it!" },
  { img: "rev-jeanvalere", w: [480, 582], ratio: 0.78, name: "Jean Valère Demard", role: "Olympic coach", quote: "Lucas helped me diversify my approach, which gave more performance to my methodology with my athletes." },
];

export const FAQ = [
  { q: "Do I need any experience?", a: "No. Around 90% of guests are complete beginners. Every retreat starts from the true foundations, with constant personal corrections." },
  { q: "Can I join alone?", a: "Absolutely, most guests come solo. Groups are capped at five, with a private room and a signed certificate of completion." },
  { q: "What should I bring?", a: "Comfortable clothes, a notebook and a water bottle. Training equipment and recovery facilities are provided." },
  { q: "Can I join with an injury?", a: "Internal training is adaptive and non-aggressive. Check with your doctor, then message Lucas so the retreat is adapted to you." },
  { q: "What results can I expect?", a: "Better posture, deeper breathing and a steadier nervous system within days, and lasting structural change you take home." },
  { q: "How does booking work?", a: "A $500 deposit secures your place. It is non-refundable but can move to a future date. The balance is paid on arrival." },
];

/**
 * Photos for the depth stages. x: offset from the centre in vw, y: offset in % of the stage height,
 * s: width in vmin at rest depth. They arrive from the vanishing point in list order.
 */
export type Shot = { name: string; w: number; x: number; y: number; s: number };

export const STAGE_INTENT: Shot[] = [
  { name: "teacher", w: 560, x: -30, y: -26, s: 17 },
  { name: "practice-zhan", w: 480, x: 28, y: -30, s: 15 },
  { name: "day-group", w: 480, x: 36, y: 24, s: 16 },
  { name: "flow-structure", w: 480, x: -38, y: 26, s: 15 },
  { name: "shili", w: 560, x: 6, y: -36, s: 13 },
  { name: "practice-breath", w: 480, x: -10, y: 36, s: 15 },
  { name: "stay-studio", w: 480, x: 40, y: -4, s: 14 },
  { name: "class-daily", w: 640, x: -40, y: -2, s: 15 },
  { name: "path-yinyang", w: 480, x: 20, y: 34, s: 14 },
  { name: "day-beach", w: 480, x: -22, y: -36, s: 14 },
  { name: "yiquan", w: 640, x: 16, y: -24, s: 13 },
];

export const STAGE_ENERGY: Shot[] = [
  { name: "flow-reset", w: 480, x: 32, y: -28, s: 16 },
  { name: "path-mastery", w: 480, x: -30, y: -30, s: 15 },
  { name: "stay-spa", w: 480, x: -36, y: 24, s: 16 },
  { name: "flow-power", w: 480, x: 38, y: 28, s: 15 },
  { name: "path-immersion", w: 480, x: -6, y: -37, s: 13 },
  { name: "stay-beach", w: 480, x: 12, y: 36, s: 15 },
  { name: "stay-meals", w: 480, x: -41, y: -3, s: 14 },
  { name: "path-reset", w: 480, x: 41, y: 0, s: 15 },
  { name: "stay-nuhuman", w: 480, x: -20, y: 35, s: 14 },
  { name: "practice-shili", w: 480, x: 22, y: -35, s: 14 },
  { name: "stay-gym", w: 480, x: -15, y: -24, s: 13 },
];
