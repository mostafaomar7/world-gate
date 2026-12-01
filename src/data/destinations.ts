import maldivesImg from "@/assets/destination-maldives.jpg";
import parisImg from "@/assets/destination-paris.jpg";
import istanbulImg from "@/assets/destination-istanbul.jpg";
import baliImg from "@/assets/destination-bali.jpg";
import seychellesImg from "@/assets/dest-seychelles.jpg";
import switzerlandImg from "@/assets/dest-switzerland.jpg";
import spainImg from "@/assets/dest-spain.jpg";
import georgiaImg from "@/assets/offer-georgia.jpg";
import azerbaijanImg from "@/assets/offer-azerbaijan.jpg";
import thailandImg from "@/assets/offer-thailand.jpg";
import malaysiaImg from "@/assets/offer-malaysia.jpg";
import singaporeImg from "@/assets/offer-singapore.jpg";
import dubaiImg from "@/assets/dest-dubai.jpg";
import moroccoImg from "@/assets/dest-morocco.jpg";
import japanImg from "@/assets/dest-japan.jpg";
import greeceImg from "@/assets/dest-greece.jpg";
import egyptImg from "@/assets/dest-egypt.jpg";
import srilankaImg from "@/assets/dest-srilanka.jpg";
import italyImg from "@/assets/dest-italy.jpg";
import chinaImg from "@/assets/dest-china.jpg";
import mauritiusImg from "@/assets/offer-mauritius.jpg";
import skiImg from "@/assets/dest-ski-courmayeur.jpg";
import ski2Img from "@/assets/dest-ski-courmayeur-2.jpg";
import chinaShanghaiImg from "@/assets/dest-china-shanghai.jpg";
import chinaHangzhouImg from "@/assets/dest-china-hangzhou.jpg";
import mauritiusLeMorneImg from "@/assets/dest-mauritius-lemorne.jpg";
import italyComoImg from "@/assets/dest-italy-como.jpg";
import switzerlandLuganoImg from "@/assets/dest-switzerland-lugano.jpg";

export interface DestinationPackage {
  name: string;
  duration: string;
  price: string;
  features: string[];
  hotelStars: number;
  /** "two" = price is for two people (shown as "للشخصين"); default is per person. */
  priceUnit?: "person" | "two";
}

export interface DestinationData {
  slug: string;
  name: string;
  country: string;
  image: string;
  gallery: string[];
  rating: number;
  tag: string;
  description: string;
  highlights: string[];
  bestTime: string;
  currency: string;
  language: string;
  visa: string;
  itinerary: { day: number; title: string; description: string }[];
  packages: DestinationPackage[];
}

export const destinations: DestinationData[] = [
  {
    slug: "maldives",
    name: "جزر المالديف",
    country: "المالديف",
    image: maldivesImg,
    gallery: [maldivesImg],
    rating: 4.9,
    tag: "الأكثر طلباً",
    description: "جزر المالديف هي جنة استوائية تضم أكثر من 1000 جزيرة مرجانية في المحيط الهندي. تشتهر بمياهها الفيروزية الصافية وشواطئها البيضاء الخلابة والفلل المائية الفاخرة.",
    highlights: ["فلل فوق الماء", "غطس مع أسماك القرش", "سبا فاخر", "عشاء رومانسي على الشاطئ", "رحلات بالقارب السريع", "مشاهدة الدلافين"],
    bestTime: "نوفمبر - أبريل",
    currency: "الروفية المالديفية (MVR)",
    language: "الديفيهية",
    visa: "فيزا عند الوصول مجانية",
    itinerary: [
      { day: 1, title: "الوصول والاستقبال", description: "استقبال في المطار ونقل بالقارب السريع إلى المنتجع، تسجيل الدخول وعشاء ترحيبي" },
      { day: 2, title: "استكشاف الجزيرة", description: "جولة في الجزيرة، سباحة في المسبح اللامتناهي، غداء على الشاطئ" },
      { day: 3, title: "مغامرة تحت الماء", description: "غطس مع الأسماك الملونة والشعاب المرجانية، رحلة بقارب الكاياك" },
      { day: 4, title: "يوم الاسترخاء", description: "جلسة سبا كاملة، يوغا عند الشروق، عشاء رومانسي تحت النجوم" },
      { day: 5, title: "رحلة الدلافين", description: "رحلة لمشاهدة الدلافين عند الغروب، صيد أسماك تقليدي" },
      { day: 6, title: "المغادرة", description: "إفطار وداعي، نقل إلى المطار والمغادرة" },
    ],
    packages: [
      { name: "الباقة الفضية", duration: "5 ليالي / 6 أيام", price: "8,500", features: ["فيلا شاطئية", "إفطار يومي", "نقل من المطار"], hotelStars: 4 },
      { name: "الباقة الذهبية", duration: "6 ليالي / 7 أيام", price: "12,500", features: ["فيلا فوق الماء", "إفطار وعشاء", "جلسة سبا", "رحلة غطس"], hotelStars: 5 },
      { name: "الباقة البلاتينية", duration: "7 ليالي / 8 أيام", price: "18,000", features: ["جناح فاخر فوق الماء", "شامل الوجبات", "سبا يومي", "جميع الأنشطة"], hotelStars: 5 },
    ],
  },
  {
    slug: "france",
    name: "فرنسا",
    country: "فرنسا",
    image: parisImg,
    gallery: [parisImg],
    rating: 4.8,
    tag: "رومانسية",
    description: "باريس، مدينة النور والحب، واحدة من أجمل مدن العالم وأكثرها زيارة. تجمع بين التاريخ العريق والفن الراقي والمطبخ الفرنسي الشهير.",
    highlights: ["برج إيفل", "متحف اللوفر", "الشانزليزيه", "قصر فرساي", "كروز نهر السين", "مونمارتر"],
    bestTime: "أبريل - أكتوبر",
    currency: "اليورو (EUR)",
    language: "الفرنسية",
    visa: "تأشيرة شنغن مطلوبة",
    itinerary: [
      { day: 1, title: "الوصول لمدينة النور", description: "الوصول والتسجيل في الفندق، جولة مسائية في الشانزليزيه وبرج إيفل" },
      { day: 2, title: "معالم باريس الشهيرة", description: "زيارة برج إيفل، متحف اللوفر، والتسوق في الشانزليزيه" },
      { day: 3, title: "فرساي الملكية", description: "رحلة يوم كامل إلى قصر فرساي وحدائقه المذهلة" },
      { day: 4, title: "مونمارتر والفن", description: "استكشاف حي مونمارتر الفني، كنيسة القلب المقدس، كروز نهر السين" },
      { day: 5, title: "التسوق والمغادرة", description: "تسوق حر في أشهر المحلات الفرنسية، المغادرة" },
    ],
    packages: [
      { name: "باقة كلاسيك", duration: "4 ليالي / 5 أيام", price: "6,200", features: ["فندق 4 نجوم وسط المدينة", "إفطار يومي", "جولة سياحية"], hotelStars: 4 },
      { name: "باقة بريميوم", duration: "6 ليالي / 7 أيام", price: "9,800", features: ["فندق 5 نجوم", "إفطار وعشاء", "جميع الجولات", "تذاكر المتاحف"], hotelStars: 5 },
    ],
  },
  {
    slug: "turkey",
    name: "تركيا",
    country: "تركيا",
    image: istanbulImg,
    gallery: [istanbulImg],
    rating: 4.7,
    tag: "عروض خاصة",
    description: "اسطنبول، المدينة التي تجمع بين قارتين، أوروبا وآسيا. تتميز بتاريخها العثماني الغني وأسواقها النابضة بالحياة ومطبخها اللذيذ.",
    highlights: ["آيا صوفيا", "المسجد الأزرق", "البازار الكبير", "قصر توبكابي", "برج غالاتا", "مضيق البوسفور"],
    bestTime: "أبريل - نوفمبر",
    currency: "الليرة التركية (TRY)",
    language: "التركية",
    visa: "بدون تأشيرة للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول لاسطنبول", description: "الاستقبال والنقل للفندق، جولة مسائية في منطقة تقسيم" },
      { day: 2, title: "السلطان أحمد", description: "زيارة آيا صوفيا، المسجد الأزرق، قصر توبكابي، البازار الكبير" },
      { day: 3, title: "رحلة البوسفور", description: "كروز في مضيق البوسفور، برج غالاتا، حي بالات الملون" },
      { day: 4, title: "تسوق وترفيه", description: "التسوق في مول إستينيا بارك، المساء في شارع الاستقلال" },
      { day: 5, title: "المغادرة", description: "وقت حر للتسوق والمغادرة" },
    ],
    packages: [
      { name: "باقة اقتصادية", duration: "4 ليالي / 5 أيام", price: "3,500", features: ["فندق 4 نجوم", "إفطار يومي", "نقل من المطار"], hotelStars: 4 },
      { name: "باقة ديلوكس", duration: "6 ليالي / 7 أيام", price: "5,800", features: ["فندق 5 نجوم بإطلالة بحرية", "إفطار وعشاء", "جولات كاملة", "كروز البوسفور"], hotelStars: 5 },
    ],
  },
  {
    slug: "indonesia",
    name: "إندونيسيا",
    country: "إندونيسيا",
    image: baliImg,
    gallery: [baliImg],
    rating: 4.9,
    tag: "مغامرة",
    description: "بالي، جزيرة الآلهة، واحدة من أجمل الجزر في العالم. تشتهر بمدرجات الأرز الخضراء ومعابدها الهندوسية القديمة وشواطئها الرائعة.",
    highlights: ["مدرجات أرز تيغالالانغ", "معبد تاناه لوت", "غابة القرود", "شاطئ نوسا دوا", "شلالات جت جت", "بركان كينتاماني"],
    bestTime: "أبريل - أكتوبر",
    currency: "الروبية الإندونيسية (IDR)",
    language: "الإندونيسية / البالية",
    visa: "بدون تأشيرة للسعوديين (30 يوم)",
    itinerary: [
      { day: 1, title: "الوصول لجزيرة الآلهة", description: "الاستقبال والنقل للفندق في منطقة نوسا دوا" },
      { day: 2, title: "أوبود الثقافية", description: "زيارة غابة القرود، مدرجات الأرز، معبد تيرتا إمبول" },
      { day: 3, title: "الشواطئ والمغامرة", description: "ركوب الأمواج، غطس في الشعاب المرجانية" },
      { day: 4, title: "البركان والشلالات", description: "رحلة لبركان كينتاماني، شلالات جت جت" },
      { day: 5, title: "معابد وغروب", description: "معبد تاناه لوت، عشاء رومانسي مع الغروب" },
      { day: 6, title: "المغادرة", description: "تسوق وتذكارات ثم المغادرة" },
    ],
    packages: [
      { name: "باقة المغامر", duration: "5 ليالي / 6 أيام", price: "7,800", features: ["فيلا خاصة بمسبح", "إفطار يومي", "جميع الأنشطة المائية"], hotelStars: 4 },
      { name: "باقة الفخامة", duration: "7 ليالي / 8 أيام", price: "11,500", features: ["فيلا فاخرة مع مسبح خاص", "شامل الوجبات", "سبا يومي", "جميع الجولات"], hotelStars: 5 },
    ],
  },
  {
    slug: "georgia",
    name: "جورجيا",
    country: "جورجيا",
    image: georgiaImg,
    gallery: [georgiaImg],
    rating: 4.6,
    tag: "طبيعة",
    description: "جورجيا، جوهرة القوقاز، تجمع بين الجبال الشاهقة والوديان الخضراء والمدن التاريخية. وجهة مثالية بأسعار مناسبة.",
    highlights: ["تبليسي القديمة", "جبال القوقاز", "كهوف فاردزيا", "بحيرة ريتسا", "كاتدرائية الثالوث", "حمامات الكبريت"],
    bestTime: "مايو - أكتوبر",
    currency: "اللاري الجورجي (GEL)",
    language: "الجورجية",
    visa: "بدون تأشيرة للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول لتبليسي", description: "استقبال ونقل للفندق، جولة مسائية في المدينة القديمة" },
      { day: 2, title: "استكشاف تبليسي", description: "قلعة ناريكالا، حمامات الكبريت، شارع روستافيلي" },
      { day: 3, title: "كازبيجي الجبلية", description: "رحلة لمنطقة كازبيجي وكنيسة جيرغيتي الثالوث" },
      { day: 4, title: "بورجومي", description: "منتجع بورجومي، مياه معدنية، تلفريك" },
      { day: 5, title: "المغادرة", description: "تسوق في البازارات المحلية والمغادرة" },
    ],
    packages: [
      { name: "باقة استكشاف", duration: "4 ليالي / 5 أيام", price: "3,800", features: ["فندق 4 نجوم", "إفطار يومي", "جولات سياحية"], hotelStars: 4 },
      { name: "باقة مميزة", duration: "6 ليالي / 7 أيام", price: "5,500", features: ["فندق 5 نجوم", "نصف إقامة", "جميع الجولات", "نقل خاص"], hotelStars: 5 },
    ],
  },
  {
    slug: "thailand",
    name: "تايلاند",
    country: "تايلاند",
    image: thailandImg,
    gallery: [thailandImg],
    rating: 4.8,
    tag: "الأكثر شعبية",
    description: "تايلاند، أرض الابتسامات، تشتهر بمعابدها الذهبية وشواطئها الاستوائية وأسواقها الليلية النابضة بالحياة ومطبخها اللذيذ.",
    highlights: ["القصر الكبير", "معابد بانكوك", "جزر فاي فاي", "بوكيت", "شيانغ ماي", "أسواق ليلية"],
    bestTime: "نوفمبر - مارس",
    currency: "البات التايلندي (THB)",
    language: "التايلندية",
    visa: "بدون تأشيرة للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول لبانكوك", description: "الاستقبال والنقل للفندق" },
      { day: 2, title: "معالم بانكوك", description: "القصر الكبير، معبد الفجر، سوق تشاتوتشاك" },
      { day: 3, title: "بوكيت", description: "طيران لبوكيت، استرخاء على الشاطئ" },
      { day: 4, title: "جزر فاي فاي", description: "رحلة بحرية لجزر فاي فاي الخلابة" },
      { day: 5, title: "أنشطة مائية", description: "غطس، جت سكي، رحلة غروب" },
      { day: 6, title: "المغادرة", description: "تسوق ومغادرة" },
    ],
    packages: [
      { name: "باقة سياحية", duration: "5 ليالي / 6 أيام", price: "6,700", features: ["فنادق 4 نجوم", "إفطار يومي", "جولات", "طيران داخلي"], hotelStars: 4 },
      { name: "باقة فاخرة", duration: "8 ليالي / 9 أيام", price: "10,500", features: ["فنادق 5 نجوم", "شامل الوجبات", "جميع الأنشطة", "سبا"], hotelStars: 5 },
    ],
  },
  {
    slug: "malaysia",
    name: "ماليزيا",
    country: "ماليزيا",
    image: malaysiaImg,
    gallery: [malaysiaImg],
    rating: 4.7,
    tag: "عائلية",
    description: "ماليزيا تجمع بين المدن الحديثة والغابات المطيرة والشواطئ الجميلة. وجهة مثالية للعائلات بتنوع ثقافي فريد.",
    highlights: ["أبراج بتروناس", "لنكاوي", "كاميرون هايلاندز", "بينانغ", "كهوف باتو", "مدينة ملاكا"],
    bestTime: "مارس - أكتوبر",
    currency: "الرينغيت الماليزي (MYR)",
    language: "الملايوية",
    visa: "بدون تأشيرة للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول لكوالالمبور", description: "استقبال ونقل للفندق، جولة مسائية" },
      { day: 2, title: "معالم كوالالمبور", description: "أبراج بتروناس، كهوف باتو، الأسواق" },
      { day: 3, title: "لنكاوي", description: "طيران للنكاوي، تلفريك، جسر السماء" },
      { day: 4, title: "جزر لنكاوي", description: "رحلة بحرية، شواطئ" },
      { day: 5, title: "العودة والتسوق", description: "العودة لكوالالمبور، تسوق" },
      { day: 6, title: "المغادرة", description: "المغادرة" },
    ],
    packages: [
      { name: "باقة عائلية", duration: "5 ليالي / 6 أيام", price: "4,500", features: ["فنادق 4 نجوم", "إفطار يومي", "طيران داخلي", "جولات"], hotelStars: 4 },
      { name: "باقة بريميوم", duration: "7 ليالي / 8 أيام", price: "7,200", features: ["فنادق 5 نجوم", "نصف إقامة", "جميع الأنشطة"], hotelStars: 5 },
    ],
  },
  {
    slug: "singapore",
    name: "سنغافورة",
    country: "سنغافورة",
    image: singaporeImg,
    gallery: [singaporeImg],
    rating: 4.8,
    tag: "مدينة حديثة",
    description: "سنغافورة مدينة المستقبل، تجمع بين ناطحات السحاب والحدائق الاستوائية. وجهة مثالية لمحبي التسوق والمأكولات العالمية.",
    highlights: ["مارينا باي ساندز", "حدائق الخليج", "جزيرة سنتوسا", "أوركارد رود", "الحي الصيني", "حديقة الحيوان الليلية"],
    bestTime: "فبراير - أبريل",
    currency: "الدولار السنغافوري (SGD)",
    language: "الإنجليزية / الملايوية",
    visa: "بدون تأشيرة للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول", description: "الوصول والتسجيل في فندق مارينا باي" },
      { day: 2, title: "حدائق الخليج", description: "حدائق الخليج، أشجار سوبرتري، عرض الضوء والصوت" },
      { day: 3, title: "سنتوسا", description: "يونيفرسال ستوديوز، أكواريوم، شاطئ سيلوسو" },
      { day: 4, title: "تسوق وثقافة", description: "أوركارد رود، الحي الصيني، كلارك كي" },
      { day: 5, title: "المغادرة", description: "تسوق المطار والمغادرة" },
    ],
    packages: [
      { name: "باقة سنغافورة", duration: "4 ليالي / 5 أيام", price: "6,190", features: ["فندق 4 نجوم", "إفطار", "تذاكر الأماكن السياحية"], hotelStars: 4 },
      { name: "باقة VIP", duration: "5 ليالي / 6 أيام", price: "9,500", features: ["مارينا باي ساندز", "شامل الوجبات", "جميع التذاكر", "نقل خاص"], hotelStars: 5 },
    ],
  },
  {
    slug: "azerbaijan",
    name: "أذربيجان",
    country: "أذربيجان",
    image: azerbaijanImg,
    gallery: [azerbaijanImg],
    rating: 4.5,
    tag: "اكتشف",
    description: "أذربيجان، أرض النار، تقع في ملتقى أوروبا وآسيا. تتميز بباكو الحديثة ومعالمها المعمارية الفريدة والطبيعة الخلابة.",
    highlights: ["أبراج اللهب", "المدينة القديمة", "مركز حيدر علييف", "شبه جزيرة أبشيرون", "غابالا", "شاطئ بحر قزوين"],
    bestTime: "أبريل - أكتوبر",
    currency: "المانات الأذربيجاني (AZN)",
    language: "الأذربيجانية",
    visa: "إلكترونية سهلة",
    itinerary: [
      { day: 1, title: "الوصول لباكو", description: "استقبال ونقل، جولة ليلية في أبراج اللهب" },
      { day: 2, title: "باكو القديمة", description: "المدينة القديمة، قصر شروان شاه، برج العذراء" },
      { day: 3, title: "باكو الحديثة", description: "مركز حيدر علييف، بوليفارد باكو" },
      { day: 4, title: "غابالا", description: "رحلة يوم لغابالا، تلفريك، طبيعة خلابة" },
      { day: 5, title: "المغادرة", description: "تسوق ومغادرة" },
    ],
    packages: [
      { name: "باقة اكتشاف", duration: "4 ليالي / 5 أيام", price: "4,200", features: ["فندق 4 نجوم", "إفطار يومي", "جولات سياحية"], hotelStars: 4 },
      { name: "باقة فاخرة", duration: "6 ليالي / 7 أيام", price: "6,500", features: ["فندق 5 نجوم", "نصف إقامة", "جميع الجولات", "نقل خاص"], hotelStars: 5 },
    ],
  },
  {
    slug: "seychelles",
    name: "جزر سيشل",
    country: "سيشل",
    image: seychellesImg,
    gallery: [seychellesImg],
    rating: 4.9,
    tag: "شهر عسل",
    description: "جزر سيشل أرخبيل استوائي في المحيط الهندي يتكون من 115 جزيرة. تشتهر بصخورها الجرانيتية الضخمة وشواطئها البكر.",
    highlights: ["شاطئ أنس سورس دارجنت", "حديقة فاليه دو ماي", "جزيرة لا ديغ", "غابة ماي الوطنية", "غطس", "صيد أسماك"],
    bestTime: "أبريل - مايو، أكتوبر - نوفمبر",
    currency: "الروبية السيشلية (SCR)",
    language: "الكريولية / الإنجليزية / الفرنسية",
    visa: "بدون تأشيرة",
    itinerary: [
      { day: 1, title: "الوصول لماهي", description: "الوصول لجزيرة ماهي والنقل للمنتجع" },
      { day: 2, title: "استكشاف ماهي", description: "شواطئ ماهي، حديقة مورن سيشلوا" },
      { day: 3, title: "جزيرة براسلين", description: "زيارة حديقة فاليه دو ماي (يونسكو)" },
      { day: 4, title: "لا ديغ", description: "أجمل شاطئ في العالم - أنس سورس دارجنت" },
      { day: 5, title: "مغامرة بحرية", description: "غطس وسنوركل في المياه الكريستالية" },
      { day: 6, title: "المغادرة", description: "استرخاء ومغادرة" },
    ],
    packages: [
      { name: "باقة رومانسية", duration: "5 ليالي / 6 أيام", price: "10,800", features: ["منتجع 5 نجوم", "إفطار وعشاء رومانسي", "سبا للأزواج"], hotelStars: 5 },
      { name: "باقة جزر متعددة", duration: "7 ليالي / 8 أيام", price: "15,500", features: ["3 جزر مختلفة", "شامل الوجبات", "جميع الأنشطة", "نقل بحري"], hotelStars: 5 },
    ],
  },
  {
    slug: "mauritius",
    name: "موريشيوس",
    country: "موريشيوس",
    image: mauritiusImg,
    gallery: [mauritiusImg, mauritiusLeMorneImg],
    rating: 4.9,
    tag: "شهر عسل",
    description: "موريشيوس، جوهرة المحيط الهندي، جزيرة استوائية تحيط بها الشعاب المرجانية والبحيرات الفيروزية. تشتهر بشواطئها البيضاء ومنتجعاتها الفاخرة وطبيعتها البركانية الخضراء، وجهة مثالية لشهر العسل والعائلات.",
    highlights: ["جبل لو مورن", "أرض الألوان السبعة (شاماريل)", "جزيرة إيل أو سيرف", "السباحة مع الدلافين", "منتزه بلاك ريفر جورجز", "غراند باي"],
    bestTime: "مايو - ديسمبر",
    currency: "الروبية الموريشيوسية (MUR)",
    language: "الإنجليزية / الفرنسية / الكريولية",
    visa: "تأشيرة عند الوصول",
    itinerary: [],
    packages: [
      { name: "عرض شهر العسل", duration: "6 ليالي / 7 أيام", price: "5,450", features: ["فندق So Sofitel Mauritius", "جناح سو - إطلالة حديقة مواجهة للبحر مع بلكونة", "شامل الإفطار", "جولات يومية", "استقبال وتوديع", "شرائح إنترنت"], hotelStars: 5 },
    ],
  },
  {
    slug: "switzerland",
    name: "سويسرا",
    country: "سويسرا",
    image: switzerlandImg,
    gallery: [switzerlandImg],
    rating: 4.9,
    tag: "شهر عسل",
    description: "سويسرا، قلب أوروبا، تشتهر بجبال الألب الشاهقة وبحيراتها الصافية ومدنها الأنيقة. وجهة مثالية لشهر العسل والعائلات.",
    highlights: ["إنترلاكن", "لوسيرن", "زيورخ", "قمة يونغفراو", "بحيرة جنيف", "قطار جلاسير إكسبريس"],
    bestTime: "يونيو - سبتمبر",
    currency: "الفرنك السويسري (CHF)",
    language: "الألمانية / الفرنسية / الإيطالية",
    visa: "تأشيرة شنغن مطلوبة",
    itinerary: [
      { day: 1, title: "الوصول لزيورخ", description: "الوصول وجولة في المدينة القديمة" },
      { day: 2, title: "لوسيرن", description: "جسر تشابل، بحيرة لوسيرن، جبل بيلاتوس" },
      { day: 3, title: "إنترلاكن", description: "قمة يونغفراو، أنشطة مغامرة" },
      { day: 4, title: "جريندلوالد", description: "وادي لوتربرونن، شلالات شتاوباخ" },
      { day: 5, title: "مونترو", description: "قلعة شيون، بحيرة جنيف، مدينة لوزان" },
      { day: 6, title: "جنيف والمغادرة", description: "نافورة جنيف، تسوق، المغادرة" },
    ],
    packages: [
      { name: "باقة رومانسية", duration: "5 ليالي / 6 أيام", price: "12,000", features: ["فنادق 4 نجوم بإطلالة جبلية", "إفطار يومي", "قطار سويس باس"], hotelStars: 4 },
      { name: "باقة فاخرة", duration: "8 ليالي / 9 أيام", price: "18,500", features: ["فنادق 5 نجوم", "نصف إقامة", "قطار جلاسير إكسبريس", "جميع الأنشطة"], hotelStars: 5 },
    ],
  },
  {
    slug: "ski-destinations",
    name: "وجهات التزلج",
    country: "إيطاليا",
    image: skiImg,
    gallery: [skiImg, ski2Img],
    rating: 4.9,
    tag: "شتوية",
    description: "استمتع بالتزلج على الثلوج في منتجع كورميير بجبال الألب الإيطالية، عند سفح جبل مون بلان أعلى قمة في جبال الألب.",
    highlights: ["التزلج على الثلوج", "منتجع كورميير", "جبل مون بلان", "جبال الألب الإيطالية"],
    bestTime: "ديسمبر - مارس",
    currency: "اليورو (EUR)",
    language: "الإيطالية",
    visa: "تأشيرة شنغن مطلوبة",
    itinerary: [],
    packages: [
      { name: "كورميير", duration: "4 ليالي", price: "8,500", priceUnit: "two", features: ["فندق 4 نجوم في كورميير", "شامل الإفطار", "التنقل من وإلى وسط ميلان"], hotelStars: 4 },
    ],
  },
  {
    slug: "spain",
    name: "إسبانيا",
    country: "إسبانيا",
    image: spainImg,
    gallery: [spainImg],
    rating: 4.7,
    tag: "ثقافة",
    description: "إسبانيا بلد الفلامنكو والعمارة الإسلامية. من برشلونة الحديثة إلى غرناطة الأندلسية، رحلة عبر التاريخ والفن.",
    highlights: ["ساغرادا فاميليا", "قصر الحمراء", "ملعب كامب نو", "لاس رامبلاس", "إشبيلية", "حي الحمراء"],
    bestTime: "مارس - يونيو، سبتمبر - نوفمبر",
    currency: "اليورو (EUR)",
    language: "الإسبانية",
    visa: "تأشيرة شنغن مطلوبة",
    itinerary: [
      { day: 1, title: "الوصول لبرشلونة", description: "الوصول وجولة في لاس رامبلاس" },
      { day: 2, title: "معالم غاودي", description: "ساغرادا فاميليا، بارك غويل، كاسا باتيو" },
      { day: 3, title: "مدريد", description: "قطار سريع لمدريد، متحف برادو، ساحة بويرتا ديل سول" },
      { day: 4, title: "طليطلة", description: "رحلة يوم لمدينة طليطلة التاريخية" },
      { day: 5, title: "غرناطة", description: "قصر الحمراء، حي البيازين الأندلسي" },
      { day: 6, title: "إشبيلية والمغادرة", description: "كاتدرائية إشبيلية، حي سانتا كروز، المغادرة" },
    ],
    packages: [
      { name: "باقة أندلسية", duration: "5 ليالي / 6 أيام", price: "7,200", features: ["فنادق 4 نجوم", "إفطار يومي", "قطار سريع", "جولات"], hotelStars: 4 },
      { name: "باقة شاملة", duration: "8 ليالي / 9 أيام", price: "11,800", features: ["فنادق 5 نجوم", "نصف إقامة", "جميع الجولات والتذاكر"], hotelStars: 5 },
    ],
  },
  {
    slug: "italy-switzerland",
    name: "إيطاليا – سويسرا",
    country: "إيطاليا – سويسرا",
    image: italyImg,
    gallery: [italyImg, italyComoImg, switzerlandLuganoImg],
    rating: 4.8,
    tag: "ثقافة",
    description: "رحلة تجمع بين إيطاليا وسويسرا: ميلان وبحيرة كومو في إيطاليا، ولوجانو وإنترلاكن في سويسرا، بسيارة إيجار وقيادة شخصية.",
    highlights: ["ميلان", "بحيرة كومو", "لوجانو", "إنترلاكن"],
    bestTime: "أبريل - يونيو، سبتمبر - أكتوبر",
    currency: "اليورو (EUR) / الفرنك السويسري (CHF)",
    language: "الإيطالية / الألمانية",
    visa: "تأشيرة شنغن مطلوبة",
    itinerary: [],
    packages: [
      { name: "ميلان – لوجانو – إنترلاكن – كومو", duration: "11 ليلة / 12 يوم", price: "6,590", features: ["ميلان: ليلتين", "لوجانو: ليلتين", "إنترلاكن: 3 ليالي", "كومو: ليلتين", "ميلان: ليلتين", "غرفة زوجية بالإفطار", "سيارة إيجار قيادة شخصية - استلام وتسليم مطار ميلان"], hotelStars: 5 },
    ],
  },
  {
    slug: "uae",
    name: "الإمارات",
    country: "الإمارات",
    image: dubaiImg,
    gallery: [dubaiImg],
    rating: 4.9,
    tag: "فخامة",
    description: "دبي، مدينة المستقبل والفخامة، تجمع بين ناطحات السحاب الأيقونية والصحراء الذهبية والشواطئ الرائعة. وجهة عالمية للتسوق والترفيه والمغامرة.",
    highlights: ["برج خليفة", "دبي مول", "نخلة جميرا", "سفاري الصحراء", "دبي فاونتن", "سوق الذهب"],
    bestTime: "نوفمبر - مارس",
    currency: "الدرهم الإماراتي (AED)",
    language: "العربية / الإنجليزية",
    visa: "بدون تأشيرة للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول لدبي", description: "الاستقبال والنقل للفندق، جولة مسائية في دبي مارينا" },
      { day: 2, title: "برج خليفة ودبي مول", description: "صعود برج خليفة، التسوق في دبي مول، عرض نافورة دبي" },
      { day: 3, title: "نخلة جميرا", description: "جولة في نخلة جميرا، أكوافنتشر، غداء في أتلانتس" },
      { day: 4, title: "سفاري الصحراء", description: "مغامرة الكثبان الرملية، عشاء بدوي تحت النجوم" },
      { day: 5, title: "المدينة القديمة", description: "سوق الذهب، خور دبي، متحف دبي، عبرة تقليدية" },
      { day: 6, title: "المغادرة", description: "تسوق حر في مول الإمارات والمغادرة" },
    ],
    packages: [
      { name: "باقة كلاسيك", duration: "4 ليالي / 5 أيام", price: "4,200", features: ["فندق 4 نجوم", "إفطار يومي", "نقل من المطار", "سفاري صحراء"], hotelStars: 4 },
      { name: "باقة بريميوم", duration: "6 ليالي / 7 أيام", price: "8,500", features: ["فندق 5 نجوم بإطلالة بحرية", "نصف إقامة", "جميع الجولات", "تذكرة برج خليفة"], hotelStars: 5 },
      { name: "باقة ألتيميت", duration: "7 ليالي / 8 أيام", price: "14,000", features: ["جناح فاخر أتلانتس", "شامل الوجبات", "جميع الأنشطة", "يخت خاص"], hotelStars: 5 },
    ],
  },
  {
    slug: "morocco",
    name: "المغرب",
    country: "المغرب",
    image: moroccoImg,
    gallery: [moroccoImg],
    rating: 4.6,
    tag: "ثقافة",
    description: "المغرب، بوابة أفريقيا، يجمع بين الأسواق النابضة بالحياة والمدن الإمبراطورية العريقة والصحراء الكبرى. تجربة فريدة من نوعها.",
    highlights: ["ساحة جامع الفنا", "مسجد الحسن الثاني", "شفشاون الزرقاء", "صحراء مرزوكة", "حدائق ماجوريل", "فاس القديمة"],
    bestTime: "مارس - مايو، سبتمبر - نوفمبر",
    currency: "الدرهم المغربي (MAD)",
    language: "العربية / الفرنسية",
    visa: "بدون تأشيرة للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول لمراكش", description: "الاستقبال والنقل للرياض، جولة في ساحة جامع الفنا" },
      { day: 2, title: "مراكش التاريخية", description: "حدائق ماجوريل، قصر الباهية، الأسواق التقليدية" },
      { day: 3, title: "شفشاون الزرقاء", description: "رحلة للمدينة الزرقاء الشهيرة والتصوير" },
      { day: 4, title: "فاس القديمة", description: "أقدم مدينة في المغرب، المدابغ، جامعة القرويين" },
      { day: 5, title: "صحراء مرزوكة", description: "ركوب الجمال في الصحراء، مبيت في خيمة فاخرة" },
      { day: 6, title: "المغادرة", description: "تسوق التحف والحرف اليدوية والمغادرة" },
    ],
    packages: [
      { name: "باقة المدن الإمبراطورية", duration: "5 ليالي / 6 أيام", price: "4,800", features: ["رياض تقليدي", "إفطار يومي", "جولات مع مرشد", "نقل خاص"], hotelStars: 4 },
      { name: "باقة الصحراء والمدن", duration: "7 ليالي / 8 أيام", price: "7,200", features: ["فنادق 5 نجوم", "نصف إقامة", "ليلة في الصحراء", "جميع الجولات"], hotelStars: 5 },
    ],
  },
  {
    slug: "japan",
    name: "اليابان",
    country: "اليابان",
    image: japanImg,
    gallery: [japanImg],
    rating: 4.9,
    tag: "مميزة",
    description: "اليابان، حيث يلتقي الماضي بالمستقبل. من معابد كيوتو القديمة إلى ناطحات سحاب طوكيو، تجربة ثقافية لا مثيل لها مع أزهار الكرز الساحرة.",
    highlights: ["جبل فوجي", "معابد كيوتو", "شيبويا كروسينغ", "قلعة أوساكا", "حدائق زن", "أكيهابارا"],
    bestTime: "مارس - مايو، أكتوبر - نوفمبر",
    currency: "الين الياباني (JPY)",
    language: "اليابانية",
    visa: "تأشيرة مطلوبة",
    itinerary: [
      { day: 1, title: "الوصول لطوكيو", description: "الاستقبال بالقطار السريع، جولة في شيبويا وشينجوكو" },
      { day: 2, title: "طوكيو الحديثة", description: "أكيهابارا، سوق تسوكيجي، برج طوكيو سكاي تري" },
      { day: 3, title: "جبل فوجي", description: "رحلة يوم لجبل فوجي وبحيرة كاواغوتشي" },
      { day: 4, title: "كيوتو التاريخية", description: "قطار شينكانسن لكيوتو، معبد كينكاكوجي، غابة الخيزران" },
      { day: 5, title: "نارا وأوساكا", description: "حديقة غزلان نارا، قلعة أوساكا، شارع دوتونبوري" },
      { day: 6, title: "المغادرة", description: "تسوق في جينزا والمغادرة" },
    ],
    packages: [
      { name: "باقة اليابان الكلاسيكية", duration: "6 ليالي / 7 أيام", price: "11,500", features: ["فنادق 4 نجوم", "إفطار يومي", "قطار JR Pass", "جولات مع مرشد"], hotelStars: 4 },
      { name: "باقة اليابان الشاملة", duration: "9 ليالي / 10 أيام", price: "17,800", features: ["فنادق 5 نجوم + ريوكان", "نصف إقامة", "جميع الجولات", "تجربة كيمونو"], hotelStars: 5 },
    ],
  },
  {
    slug: "china",
    name: "الصين",
    country: "الصين",
    image: chinaImg,
    gallery: [chinaImg, chinaShanghaiImg, chinaHangzhouImg],
    rating: 4.7,
    tag: "اكتشف",
    description: "الصين، حضارة تمتد لأكثر من 5000 عام. من سور الصين العظيم والمدينة المحرمة في بكين إلى ناطحات سحاب شنغهاي وجبال تشانغجياجيه الساحرة، تجربة تجمع بين التاريخ العريق والحداثة المذهلة.",
    highlights: ["سور الصين العظيم", "المدينة المحرمة (بكين)", "كورنيش البوند (شنغهاي)", "جبال تشانغجياجيه", "جيش التيراكوتا (شيآن)", "ديزني لاند شنغهاي"],
    bestTime: "أبريل - مايو، سبتمبر - أكتوبر",
    currency: "اليوان الصيني (CNY)",
    language: "الصينية (الماندرين)",
    visa: "نساعدك في إجراءات التأشيرة",
    itinerary: [],
    packages: [
      { name: "شنغهاي وهانزو", duration: "9 ليالي", price: "4,800", priceUnit: "two", features: ["5 ليالي شنغهاي - فندق 4 نجوم", "3 ليالي هانزو - فندق 5 نجوم", "ليلة شنغهاي - فندق 4 نجوم", "شامل الإفطار", "التنقل من وإلى مطار شنغهاي"], hotelStars: 5 },
    ],
  },
  {
    slug: "greece",
    name: "اليونان",
    country: "اليونان",
    image: greeceImg,
    gallery: [greeceImg],
    rating: 4.8,
    tag: "رومانسية",
    description: "اليونان، مهد الحضارة الغربية، تتميز بجزرها الخلابة ذات المباني البيضاء والقباب الزرقاء، وآثارها العريقة ومطبخها المتوسطي اللذيذ.",
    highlights: ["سانتوريني", "أكروبوليس أثينا", "ميكونوس", "ميتيورا", "كريت", "غروب أويا"],
    bestTime: "مايو - أكتوبر",
    currency: "اليورو (EUR)",
    language: "اليونانية",
    visa: "تأشيرة شنغن مطلوبة",
    itinerary: [
      { day: 1, title: "الوصول لأثينا", description: "الاستقبال وجولة في حي بلاكا التاريخي" },
      { day: 2, title: "أكروبوليس والآثار", description: "أكروبوليس، متحف الأكروبوليس، معبد زيوس" },
      { day: 3, title: "سانتوريني", description: "طيران لسانتوريني، استكشاف أويا، غروب الشمس الشهير" },
      { day: 4, title: "جولة الجزيرة", description: "شاطئ الرمال الحمراء، بركان نيا كاميني، تذوق النبيذ" },
      { day: 5, title: "ميكونوس", description: "جزيرة ميكونوس، طواحين الهواء، شاطئ باراديس" },
      { day: 6, title: "المغادرة", description: "تسوق في أثينا والمغادرة" },
    ],
    packages: [
      { name: "باقة الجزر اليونانية", duration: "5 ليالي / 6 أيام", price: "8,200", features: ["فنادق 4 نجوم بإطلالة بحرية", "إفطار يومي", "نقل بين الجزر", "جولات"], hotelStars: 4 },
      { name: "باقة شهر العسل", duration: "7 ليالي / 8 أيام", price: "13,500", features: ["فنادق 5 نجوم مع مسبح خاص", "نصف إقامة", "كروز الجزر", "عشاء رومانسي"], hotelStars: 5 },
    ],
  },
  {
    slug: "egypt",
    name: "مصر",
    country: "مصر",
    image: egyptImg,
    gallery: [egyptImg],
    rating: 4.7,
    tag: "تاريخية",
    description: "مصر، أرض الفراعنة والحضارة العريقة. من أهرامات الجيزة العظيمة إلى معابد الأقصر ومنتجعات البحر الأحمر، رحلة عبر آلاف السنين.",
    highlights: ["أهرامات الجيزة", "وادي الملوك", "معبد الكرنك", "نهر النيل", "خان الخليلي", "شرم الشيخ"],
    bestTime: "أكتوبر - أبريل",
    currency: "الجنيه المصري (EGP)",
    language: "العربية",
    visa: "تأشيرة عند الوصول للسعوديين",
    itinerary: [
      { day: 1, title: "الوصول للقاهرة", description: "الاستقبال والنقل للفندق، جولة مسائية على كورنيش النيل" },
      { day: 2, title: "الأهرامات وأبو الهول", description: "أهرامات الجيزة، أبو الهول، المتحف المصري الكبير" },
      { day: 3, title: "القاهرة الإسلامية", description: "قلعة صلاح الدين، خان الخليلي، شارع المعز" },
      { day: 4, title: "الأقصر", description: "طيران للأقصر، معبد الكرنك، وادي الملوك" },
      { day: 5, title: "كروز النيل", description: "رحلة نيلية لأسوان، معبد كوم أمبو" },
      { day: 6, title: "المغادرة", description: "زيارة السد العالي ومعبد فيلة والمغادرة" },
    ],
    packages: [
      { name: "باقة الفراعنة", duration: "5 ليالي / 6 أيام", price: "3,900", features: ["فنادق 4 نجوم", "إفطار يومي", "طيران داخلي", "جولات مع مرشد"], hotelStars: 4 },
      { name: "باقة النيل الفاخرة", duration: "7 ليالي / 8 أيام", price: "6,800", features: ["فنادق 5 نجوم + كروز نيلي", "شامل الوجبات", "جميع الجولات والتذاكر"], hotelStars: 5 },
    ],
  },
  {
    slug: "sri-lanka",
    name: "سريلانكا",
    country: "سريلانكا",
    image: srilankaImg,
    gallery: [srilankaImg],
    rating: 4.6,
    tag: "مغامرة",
    description: "سريلانكا، لؤلؤة المحيط الهندي، تتميز بتنوعها الطبيعي المذهل من الشواطئ الذهبية إلى مزارع الشاي الخضراء والمعابد البوذية القديمة والحياة البرية الغنية.",
    highlights: ["صخرة سيجيريا", "معبد السن المقدس", "مزارع الشاي", "يالا سفاري", "شواطئ ميريسا", "قطار إيلا"],
    bestTime: "ديسمبر - مارس",
    currency: "الروبية السريلانكية (LKR)",
    language: "السنهالية / التاميلية",
    visa: "إلكترونية سهلة",
    itinerary: [
      { day: 1, title: "الوصول لكولومبو", description: "الاستقبال والنقل، جولة في كولومبو الحديثة" },
      { day: 2, title: "سيجيريا", description: "صعود صخرة الأسد الشهيرة، معبد دامبولا الذهبي" },
      { day: 3, title: "كاندي", description: "معبد السن المقدس، عرض الرقص التقليدي، حديقة النباتات" },
      { day: 4, title: "إيلا ومزارع الشاي", description: "رحلة القطار الشهير عبر مزارع الشاي، شلالات رافانا" },
      { day: 5, title: "يالا سفاري", description: "رحلة سفاري لمشاهدة الفهود والفيلة البرية" },
      { day: 6, title: "المغادرة", description: "شاطئ ميريسا لمشاهدة الحيتان والمغادرة" },
    ],
    packages: [
      { name: "باقة المغامر", duration: "5 ليالي / 6 أيام", price: "5,200", features: ["فنادق 4 نجوم", "إفطار يومي", "نقل خاص", "سفاري يالا"], hotelStars: 4 },
      { name: "باقة الفخامة", duration: "7 ليالي / 8 أيام", price: "8,900", features: ["فنادق 5 نجوم بوتيك", "نصف إقامة", "جميع الجولات", "رحلة مشاهدة الحيتان"], hotelStars: 5 },
    ],
  },
];

// Old city-based slugs, kept so existing links and search results redirect to the country page.
export const legacyDestinationSlugs: Record<string, string> = {
  paris: "france",
  istanbul: "turkey",
  bali: "indonesia",
  dubai: "uae",
};

export const getDestinationBySlug = (slug: string) => destinations.find((d) => d.slug === slug);
