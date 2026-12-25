import type { Localized } from "./i18n";
import { asset } from "./site";

export interface Project {
  slug: string;
  name: Localized;
  tagline: Localized;
  summary: Localized;
  /** Detail-page copy, one string per paragraph. */
  overview: Localized<string[]>;
  highlights: Localized<string[]>;
  type: Localized;
  /** `null` hides the location row. */
  location: Localized | null;
  mapUrl: string | null;
  /** What PCG is responsible for on this asset. */
  services: Localized<string[]>;
  cover: string;
  /** CSS object-position keeping the subject in frame when the cover is cropped. Defaults to the centre. */
  coverPosition?: string;
  /** Overrides coverPosition in the project page hero, which crops much wider than the cards. */
  heroPosition?: string;
  /** The first photo is the cover; the rest fill the gallery grid. */
  gallery: string[];
  /** How many photos right after the cover are portrait; the remaining ones are landscape. Defaults to 0. */
  portraitCount?: number;
}

function photos(slug: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => asset(`/images/projects/${slug}/${String(i + 1).padStart(2, "0")}.jpg`));
}

export const projects: Project[] = [
  {
    slug: "east-view",
    name: { en: "EastView Mall", ar: "إيست فيو مول" },
    tagline: { en: "Where lifestyle meets convenience", ar: "حيث يلتقي أسلوب الحياة بالراحة" },
    summary: {
      en: "A sleek, modern mall in North Teseen with a curated mix of fashion, electronics and everyday essentials, and dining from casual cafés to fine restaurants.",
      ar: "مول عصري أنيق في شمال التسعين يضم تشكيلة مختارة من الموضة والإلكترونيات والاحتياجات اليومية، وخيارات طعام تمتد من المقاهي إلى المطاعم الراقية.",
    },
    overview: {
      en: [
        "EastView Mall blends lifestyle and convenience in a sleek, modern design. Its curated store mix covers fashion, electronics and daily essentials, making it an easy choice for planned shopping trips and quick visits alike.",
        "Dining ranges from casual cafés to fine restaurants, giving the mall a steady rhythm from morning through evening. PCG keeps that rhythm consistent — from the tenant line-up to how the property looks and runs every day.",
      ],
      ar: [
        "يمزج إيست فيو مول بين أسلوب الحياة والراحة في تصميم عصري أنيق. تغطي تشكيلة متاجره المختارة الموضة والإلكترونيات والاحتياجات اليومية، ما يجعله خياراً سهلاً لرحلات التسوق المخططة والزيارات السريعة على حد سواء.",
        "تتنوع خيارات الطعام من المقاهي إلى المطاعم الراقية، ما يمنح المول حيوية مستمرة من الصباح حتى المساء. وتحافظ PCG على هذا الإيقاع ثابتاً — من مزيج المستأجرين إلى مظهر المبنى وتشغيله اليومي.",
      ],
    },
    highlights: {
      en: [
        "Curated mix of fashion, electronics and essentials",
        "Dining from casual cafés to fine restaurants",
        "Sleek, modern architecture",
        "Active from morning through evening",
      ],
      ar: [
        "تشكيلة مختارة من الموضة والإلكترونيات والاحتياجات الأساسية",
        "خيارات طعام من المقاهي إلى المطاعم الراقية",
        "تصميم معماري عصري أنيق",
        "حيوية مستمرة من الصباح حتى المساء",
      ],
    },
    type: { en: "Shopping mall", ar: "مول تجاري" },
    location: { en: "North Teseen, New Cairo", ar: "شمال التسعين، القاهرة الجديدة" },
    mapUrl: "https://maps.app.goo.gl/5uYjScQjdZzmGThbA",
    services: {
      en: ["Leasing & tenant mix", "Property operations", "Tenant relations", "Marketing & activation"],
      ar: ["التأجير ومزيج المستأجرين", "تشغيل العقار", "علاقات المستأجرين", "التسويق والفعاليات"],
    },
    cover: asset("/images/projects/east-view/01.jpg"),
    gallery: photos("east-view", 10),
    portraitCount: 4,
  },
  {
    slug: "pyramids-avenue",
    name: { en: "Pyramids Avenue", ar: "حدائق الأهرام" },
    tagline: { en: "A dining and leisure strip, day and night", ar: "وجهة للطعام والترفيه ليلاً ونهاراً" },
    summary: {
      en: "A lively dining destination on Al Wahat Road with something for every taste — from coffee and a quick snack to a long meal with friends.",
      ar: "وجهة طعام حيوية على طريق الواحات تناسب كل الأذواق — من القهوة والوجبات الخفيفة إلى وجبة على مهل مع الأصدقاء.",
    },
    overview: {
      en: [
        "Pyramids Avenue is a lively dining destination with something for every taste — from coffee and a quick snack to a leisurely meal with friends.",
        "Well-known brands line a single, easy-to-reach strip with a relaxed, energetic atmosphere. Managing it means keeping a busy food destination clean, safe and inviting at every hour it's open.",
      ],
      ar: [
        "حدائق الأهرام وجهة طعام حيوية تناسب كل الأذواق — من القهوة والوجبات الخفيفة إلى وجبة على مهل مع الأصدقاء.",
        "تصطف علامات تجارية معروفة على امتداد واحد يسهل الوصول إليه، في أجواء مريحة ونابضة بالحياة. وإدارتها تعني الحفاظ على وجهة طعام مزدحمة نظيفة وآمنة وجذابة في كل ساعات العمل.",
      ],
    },
    highlights: {
      en: ["Dining for every taste", "From quick snacks to leisurely meals", "Relaxed, energetic atmosphere", "Open day and night"],
      ar: [
        "خيارات طعام لكل الأذواق",
        "من الوجبات الخفيفة السريعة إلى الوجبات على مهل",
        "أجواء مريحة ونابضة بالحياة",
        "مفتوحة ليلاً ونهاراً",
      ],
    },
    type: { en: "Dining & leisure hub", ar: "وجهة طعام وترفيه" },
    location: { en: "Al Wahat Road, 6th of October", ar: "طريق الواحات، 6 أكتوبر" },
    mapUrl: "https://maps.app.goo.gl/YCTdzLEsdeJs9MYK8",
    services: {
      en: ["Property operations", "Tenant relations", "Facility & safety management", "Marketing & activation"],
      ar: ["تشغيل العقار", "علاقات المستأجرين", "إدارة المرافق والسلامة", "التسويق والفعاليات"],
    },
    cover: asset("/images/projects/pyramids-avenue/01.jpg"),
    coverPosition: "50% 28%",
    heroPosition: "50% 62%",
    gallery: photos("pyramids-avenue", 6),
  },
  {
    slug: "central-5",
    name: { en: "Central 5 Mall", ar: "سنترال 5 مول" },
    tagline: { en: "The heart of urban retail", ar: "قلب تجربة التسوق الحضري" },
    summary: {
      en: "A top-tier shopping destination in South Teseen, with stores from high-end fashion to everyday services and a generous range of dining.",
      ar: "وجهة تسوق من الطراز الأول في جنوب التسعين، تضم متاجر من الموضة الراقية إلى الخدمات اليومية ومجموعة واسعة من خيارات الطعام.",
    },
    overview: {
      en: [
        "Central 5 Mall brings a top-tier shopping experience to a lively, modern setting. Its tenant mix spans high-end fashion, lifestyle brands and the everyday services residents rely on, all under one roof.",
        "A generous dining offer turns quick errands into longer visits. PCG runs the mall end to end — tenant relations, operations and the visitor experience — so it performs as well as it looks.",
      ],
      ar: [
        "يقدّم سنترال 5 مول تجربة تسوق من الطراز الأول في بيئة عصرية حيوية. يمتد مزيج المستأجرين فيه من الموضة الراقية وعلامات أسلوب الحياة إلى الخدمات اليومية التي يعتمد عليها السكان، وكل ذلك تحت سقف واحد.",
        "تحوّل خيارات الطعام المتنوعة الزيارات السريعة إلى زيارات أطول. وتدير PCG المول بالكامل — من علاقات المستأجرين والتشغيل إلى تجربة الزوار — ليكون أداؤه بقدر جماله.",
      ],
    },
    highlights: {
      en: [
        "Tenant mix from high-end fashion to everyday services",
        "Wide range of dining options",
        "Modern, lively shopping environment",
        "Managed end to end by PCG",
      ],
      ar: [
        "مزيج مستأجرين من الموضة الراقية إلى الخدمات اليومية",
        "مجموعة واسعة من خيارات الطعام",
        "بيئة تسوق عصرية وحيوية",
        "إدارة متكاملة بواسطة PCG",
      ],
    },
    type: { en: "Shopping mall", ar: "مول تجاري" },
    location: { en: "South Teseen, New Cairo", ar: "جنوب التسعين، القاهرة الجديدة" },
    mapUrl: "https://maps.app.goo.gl/zZDCZvVa1qf2GxGh9",
    services: {
      en: ["Leasing & tenant mix", "Property operations", "Tenant relations", "Financial reporting"],
      ar: ["التأجير ومزيج المستأجرين", "تشغيل العقار", "علاقات المستأجرين", "التقارير المالية"],
    },
    cover: asset("/images/projects/central-5/01.jpg"),
    heroPosition: "50% 30%",
    gallery: photos("central-5", 8),
    portraitCount: 3,
  },
  {
    slug: "misr-el-mahrousa",
    name: { en: "Misr El Mahrousa", ar: "مصر المحروسة" },
    tagline: { en: "A culinary journey through authentic cuisine", ar: "رحلة طهوية عبر المطبخ الأصيل" },
    summary: {
      en: "A mall dedicated entirely to authentic Arabic dining — traditional dishes crafted with passion in a vibrant, welcoming atmosphere.",
      ar: "مول مخصص بالكامل لتجارب المأكولات العربية الأصيلة — أطباق تقليدية تُعدّ بشغف في أجواء حيوية ودافئة.",
    },
    overview: {
      en: [
        "Misr El Mahrousa is a mall dedicated entirely to authentic Arabic dining. Every tenant is chosen to contribute to a single culinary journey through traditional cuisine.",
        "Dishes crafted with passion meet a vibrant, welcoming atmosphere — a place for families and friends to gather around food. Keeping that concept coherent is at the centre of how PCG manages it.",
      ],
      ar: [
        "مصر المحروسة مول مخصص بالكامل لتجارب المأكولات العربية الأصيلة. يُختار كل مستأجر ليسهم في رحلة طهوية واحدة عبر المطبخ التقليدي.",
        "أطباق تُعدّ بشغف في أجواء حيوية ودافئة — مكان تجتمع فيه العائلات والأصدقاء حول الطعام. والحفاظ على تماسك هذه الفكرة هو جوهر إدارة PCG للمشروع.",
      ],
    },
    highlights: {
      en: [
        "Dedicated to authentic Arabic cuisine",
        "Traditional dishes crafted with passion",
        "Vibrant, welcoming atmosphere",
        "A gathering place for families and friends",
      ],
      ar: ["مخصص للمطبخ العربي الأصيل", "أطباق تقليدية تُعدّ بشغف", "أجواء حيوية ودافئة", "مكان يجمع العائلات والأصدقاء"],
    },
    type: { en: "Dining mall", ar: "مول مطاعم" },
    location: null,
    mapUrl: null,
    services: {
      en: ["Concept & tenant curation", "Property operations", "Tenant relations", "Marketing & activation"],
      ar: ["الحفاظ على الفكرة واختيار المستأجرين", "تشغيل العقار", "علاقات المستأجرين", "التسويق والفعاليات"],
    },
    cover: asset("/images/projects/misr-el-mahrousa/01.jpg"),
    coverPosition: "50% 39%",
    heroPosition: "50% 25%",
    gallery: photos("misr-el-mahrousa", 7),
    portraitCount: 3,
  },
  {
    slug: "north-lanes",
    name: { en: "North Lanes", ar: "نورث لينز" },
    tagline: { en: "Sahel's first drive-thru food & beverage spot", ar: "أول محطة درايف ثرو للأطعمة والمشروبات في الساحل" },
    summary: {
      en: "A reimagining of fast food in a modern, stylish setting — a convenient stop for beach-goers, travellers and locals after a quick, high-quality meal on the go.",
      ar: "إعادة تصوّر للوجبات السريعة في بيئة عصرية أنيقة — محطة مريحة لمرتادي الشاطئ والمسافرين والسكان المحليين الباحثين عن وجبة سريعة وعالية الجودة أثناء التنقل.",
    },
    overview: {
      en: [
        "North Lanes is Sahel's first drive-thru food and beverage destination — a reimagining of fast food in a modern, stylish setting.",
        "Designed around people on the move, it gives beach-goers, travellers and locals a convenient way to pick up a quick, high-quality meal without leaving the road. PCG keeps the line-up sharp and the operation running smoothly through the busiest stretches of the season.",
      ],
      ar: [
        "نورث لينز هي أول وجهة درايف ثرو للأطعمة والمشروبات في الساحل — إعادة تصوّر للوجبات السريعة في بيئة عصرية أنيقة.",
        "صُمّمت حول الأشخاص أثناء تنقلهم، لتمنح مرتادي الشاطئ والمسافرين والسكان المحليين طريقة مريحة للحصول على وجبة سريعة وعالية الجودة دون مغادرة الطريق. وتحافظ PCG على تميّز مزيج العلامات وسلاسة التشغيل في أكثر فترات الموسم ازدحاماً.",
      ],
    },
    highlights: {
      en: [
        "Sahel's first drive-thru F&B destination",
        "Built for beach-goers, travellers and locals",
        "Modern, stylish design",
        "Quick, high-quality dining on the go",
      ],
      ar: [
        "أول وجهة درايف ثرو للأطعمة والمشروبات في الساحل",
        "مصمّمة لمرتادي الشاطئ والمسافرين والسكان المحليين",
        "تصميم عصري أنيق",
        "وجبات سريعة وعالية الجودة أثناء التنقل",
      ],
    },
    type: { en: "Drive-thru F&B destination", ar: "وجهة درايف ثرو للأطعمة والمشروبات" },
    location: { en: "Sahel", ar: "الساحل" },
    mapUrl: "https://maps.app.goo.gl/jVuZoypkZqWDmVAu7",
    services: {
      en: ["Leasing & tenant mix", "Property operations", "Tenant relations", "Marketing & activation"],
      ar: ["التأجير ومزيج المستأجرين", "تشغيل العقار", "علاقات المستأجرين", "التسويق والفعاليات"],
    },
    cover: asset("/images/projects/north-lanes/01.jpg"),
    gallery: photos("north-lanes", 13),
    portraitCount: 7,
  },
  {
    slug: "khalf-el-academy",
    name: { en: "Khalf el Academy", ar: "خلف الأكاديمية" },
    tagline: { en: "Your all-in-one hub for shopping, dining and services", ar: "وجهتك الشاملة للتسوق والطعام والخدمات" },
    summary: {
      en: "A community hub that brings together curated retail, dining and essential services — equally suited to a quick errand or a relaxed day out.",
      ar: "مركز مجتمعي يجمع بين تشكيلة مختارة من متاجر التجزئة وخيارات الطعام والخدمات الأساسية — يناسب المهام السريعة كما يناسب قضاء يوم هادئ.",
    },
    overview: {
      en: [
        "Khalf el Academy is a community hub designed around the diverse needs of the neighbourhood it serves.",
        "Retail stores, dining and essential services sit side by side, so visitors can take care of daily life in a single, well-managed destination. PCG curates the tenant mix and runs the property day to day.",
      ],
      ar: [
        "خلف الأكاديمية مركز مجتمعي صُمّم حول الاحتياجات المتنوعة للمنطقة التي يخدمها.",
        "تتجاور متاجر التجزئة وخيارات الطعام والخدمات الأساسية، ليتمكن الزوار من إنجاز احتياجاتهم اليومية في وجهة واحدة تُدار باحترافية. وتتولى PCG اختيار المستأجرين وتشغيل العقار يومياً.",
      ],
    },
    highlights: {
      en: [
        "Retail, dining and essential services in one place",
        "Designed around community needs",
        "Curated tenant selection",
        "Managed day to day by PCG",
      ],
      ar: [
        "تسوق وطعام وخدمات أساسية في مكان واحد",
        "مصمّم حول احتياجات المجتمع",
        "اختيار مدروس للمستأجرين",
        "يُدار يومياً بواسطة PCG",
      ],
    },
    type: { en: "Community hub", ar: "مركز مجتمعي" },
    location: { en: "Behind the Police Academy, New Cairo", ar: "خلف أكاديمية الشرطة، القاهرة الجديدة" },
    mapUrl: "https://maps.app.goo.gl/NeaDjmeVev3bCz7C7",
    services: {
      en: ["Leasing & tenant mix", "Property operations", "Tenant relations", "Facility & safety management"],
      ar: ["التأجير ومزيج المستأجرين", "تشغيل العقار", "علاقات المستأجرين", "إدارة المرافق والسلامة"],
    },
    cover: asset("/images/projects/khalf-el-academy/01.jpg"),
    coverPosition: "50% 40%",
    gallery: photos("khalf-el-academy", 3),
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The projects on the home page, in display order. The first one gets the large tile. */
const featuredSlugs = ["east-view", "north-lanes", "central-5"];

export const featuredProjects: Project[] = featuredSlugs.flatMap((slug) => getProject(slug) ?? []);

export function nextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
