import type { LocalizedText } from "@/data/products";

export const siteConfig = {
  name: "Hudson Wilson Living",
  domain: "hudsonwilsonliving.com",
  email: "contact@hudsonwilsonliving.com",
  address: {
    en: "Room 903, 9/F, Cameron Commercial Centre, 458-468 Hennessy Road, Causeway Bay, Hong Kong",
    zh: "香港铜锣湾轩尼诗道458-468号嘉伦商业中心9楼903室",
  } satisfies LocalizedText,
};

export const unitCopy = {
  objects: { en: "objects", zh: "件" } satisfies LocalizedText,
};

export const navigationItems: Array<{ href: string; label: LocalizedText }> = [
  { href: "/products", label: { en: "Collection", zh: "产品" } },
  { href: "/about", label: { en: "Our story", zh: "关于" } },
  { href: "/contact", label: { en: "Trade desk", zh: "商务" } },
];

/** 首页轮播图，按展示顺序排列。 */
export const heroSlides: Array<{ image: string; label: LocalizedText }> = [
  { image: "/images/01.webp", label: { en: "Guest room", zh: "客房" } },
  { image: "/images/02.webp", label: { en: "Bedroom", zh: "卧室" } },
  { image: "/images/03.webp", label: { en: "Dining room", zh: "餐厅" } },
  { image: "/images/04.webp", label: { en: "Living room", zh: "客厅" } },
];

/** 各内页页头横幅图片。 */
export const pageHeadImages = {
  collection: "/images/collection.webp",
  story: "/images/story.webp",
  tradeDesk: "/images/trade-desk.webp",
};

export const homeCopy = {
  heroTitle: {
    en: "Objects for the way you live.",
    zh: "为日常起居而选的物件。",
  },
  heroPrimary: { en: "Browse the collection", zh: "浏览全部产品" },
  heroSecondary: { en: "Trade enquiry", zh: "商务咨询" },
  carouselLabel: { en: "Featured rooms", zh: "品牌空间" },
  carouselPause: { en: "Pause slideshow", zh: "暂停轮播" },
  carouselPlay: { en: "Play slideshow", zh: "播放轮播" },
  carouselPrevious: { en: "Previous image", zh: "上一张" },
  carouselNext: { en: "Next image", zh: "下一张" },
  carouselTarget: { en: "Go to image", zh: "切换图片" },
  collectionsTitle: { en: "Five collections", zh: "五大系列" },
  selectedTitle: { en: "Selected objects", zh: "精选单品" },
  statement: {
    en: "The useful object first. The ornament can wait.",
    zh: "先用得上的物件，装饰可以稍后。",
  },
  closeTitle: { en: "Trade enquiries", zh: "商务咨询" },
};

export const productsCopy = {
  title: { en: "The collection", zh: "产品系列" },
  allLabel: { en: "All objects", zh: "全部产品" },
  objectCount: { en: "objects", zh: "件" },
  enquire: { en: "Enquire about this object", zh: "咨询此产品" },
  close: { en: "Close", zh: "关闭" },
  closeTitle: { en: "Trade enquiries", zh: "商务咨询" },
};

export const aboutCopy = {
  title: { en: "The house of Hudson Wilson", zh: "Hudson Wilson 之家" },
  introTitle: { en: "A house, assembled slowly", zh: "慢慢搭建的家" },
  imageCaption: {
    en: "Light grey sintered stone, black steel.",
    zh: "浅灰岩板与黑色钢。",
  },
  introBody: [
    {
      en: "Hudson Wilson Living brings together objects for the everyday home: storage, outdoor living, furniture, lighting, and the kitchen.",
      zh: "Hudson Wilson Living 汇集日常家居物件，覆盖收纳、户外、家具、灯具与厨房。",
    },
    {
      en: "Our collection begins with the parts of a home that do the quiet work: the box, the rack, the lamp, the table.",
      zh: "我们的系列从家中那些安静工作的部分开始：收纳箱、架子、灯具与桌子。",
    },
    {
      en: "We choose pieces for material, function, and the way they sit in a room.",
      zh: "我们从材质、功能与空间感受出发挑选每一件产品。",
    },
  ],
  holdsTitle: { en: "What we make", zh: "我们的产品" },
  closeTitle: { en: "Trade enquiries", zh: "商务咨询" },
};

export const contactCopy = {
  title: { en: "Trade enquiries", zh: "商务咨询" },
  emailHeading: { en: "Write to the trade desk", zh: "联系商务邮箱" },
  addressHeading: { en: "Office", zh: "办公地址" },
};

export const footerCopy = {
  tagline: {
    en: "A home and lifestyle brand for everyday living.",
    zh: "面向日常生活的家居品牌。",
  },
  collectionHeading: { en: "Collection", zh: "产品系列" },
  houseHeading: { en: "House", zh: "关于" },
  contactHeading: { en: "Contact", zh: "联系" },
  legal: { en: "© 2026 Hudson Wilson Living", zh: "© 2026 Hudson Wilson Living" },
};
