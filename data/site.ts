import type { LocalizedText } from "@/data/products";

export const siteConfig = {
  name: "Hudson Wilson Living",
  domain: "hudsonwilsonliving.com",
  email: "contact@hudsonwilsonliving.com",
};

export const unitCopy = {
  objects: { en: "objects", zh: "件" } satisfies LocalizedText,
};

export const navigationItems: Array<{ href: string; label: LocalizedText }> = [
  { href: "/products", label: { en: "Collection", zh: "产品" } },
  { href: "/about", label: { en: "Our story", zh: "关于" } },
  { href: "/contact", label: { en: "Trade desk", zh: "商务" } },
];

export const homeCopy = {
  heroTitle: {
    en: "Objects for the way you live.",
    zh: "为日常起居而选的物件。",
  },
  heroLede: {
    en: "Five collections for storage, open air, furniture, light, and the kitchen.",
    zh: "五大系列，涵盖收纳、户外、家具、灯光与厨房。",
  },
  heroPrimary: { en: "Browse the collection", zh: "浏览全部产品" },
  heroSecondary: { en: "Trade enquiry", zh: "商务咨询" },
  heroCaptionName: { en: "Floor Lamp", zh: "落地灯" },
  heroCaptionMeta: {
    en: "Black steel and linen. HW-024",
    zh: "黑色钢与亚麻。HW-024",
  },
  collectionsTitle: { en: "Five collections", zh: "五大系列" },
  collectionsNote: {
    en: "Five rooms of the house, five groups of objects.",
    zh: "五个空间，五组物件。",
  },
  selectedTitle: { en: "Selected objects", zh: "精选单品" },
  selectedNote: {
    en: "Three pieces from across the house.",
    zh: "来自不同空间的三个物件。",
  },
  statement: {
    en: "The useful object first. The ornament can wait.",
    zh: "先用得上的物件，装饰可以稍后。",
  },
  closeTitle: { en: "Trade enquiries", zh: "商务咨询" },
  closeLede: {
    en: "For the collection, a single object, or a wholesale order, write to us.",
    zh: "如需了解系列、单件产品或批发合作，欢迎来信。",
  },
};

export const productsCopy = {
  title: { en: "The collection", zh: "产品系列" },
  lede: {
    en: "Thirty-nine objects in five collections for the everyday home.",
    zh: "五大系列，三十九件单品，为日常家居而选。",
  },
  allLabel: { en: "All objects", zh: "全部产品" },
  objectCount: { en: "objects", zh: "件" },
  enquire: { en: "Enquire about this object", zh: "咨询此产品" },
  close: { en: "Close", zh: "关闭" },
  closeTitle: { en: "Need the full line list?", zh: "需要完整产品清单？" },
  closeLede: {
    en: "Write to the trade desk with the collections you need.",
    zh: "请将所需系列发送至商务邮箱。",
  },
};

export const aboutCopy = {
  title: { en: "The house of Hudson Wilson", zh: "Hudson Wilson 之家" },
  lede: {
    en: "A home and lifestyle brand for storage, outdoor living, furniture, lighting, and the kitchen.",
    zh: "面向家居与生活方式的品牌，覆盖收纳、户外、家具、灯具与厨房。",
  },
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
  holdsNote: {
    en: "Five groups, thirty-nine objects.",
    zh: "五个类别，三十九件单品。",
  },
  chooseTitle: { en: "What we look for", zh: "我们的选择标准" },
  chooseRows: [
    {
      title: { en: "Material", zh: "材质" },
      body: {
        en: "Materials that suit the room: durable plastics for wet spaces, aluminium for folding pieces, oak and stone for the table.",
        zh: "让材质对应用途：潮湿空间使用耐用塑料，折叠件使用铝合金，餐桌使用橡木与岩板。",
      },
    },
    {
      title: { en: "Use", zh: "用途" },
      body: {
        en: "A clear job, and nothing added that the object does not need.",
        zh: "用途清楚，不添加产品并不需要的部分。",
      },
    },
    {
      title: { en: "Clarity", zh: "清晰" },
      body: {
        en: "A quiet shape that sits easily in a room.",
        zh: "安静的形状，放进空间里自然合适。",
      },
    },
  ],
  closeTitle: { en: "Ask about the collection", zh: "咨询产品系列" },
  closeLede: {
    en: "For a line list, a sample request, or a wholesale enquiry, write to the trade desk.",
    zh: "如需完整清单、样品或批发咨询，请联系商务邮箱。",
  },
};

export const contactCopy = {
  title: { en: "Trade enquiries", zh: "商务咨询" },
  lede: {
    en: "Write to us about the collection, a single object, or a wholesale order.",
    zh: "欢迎就来信咨询产品系列、单件产品或批发订单。",
  },
  emailHeading: { en: "Write to the trade desk", zh: "联系商务邮箱" },
  emailNote: {
    en: "One address for trade, press, and general questions.",
    zh: "商务、媒体与一般咨询均使用同一邮箱。",
  },
  includeHeading: { en: "What to include", zh: "请一并说明" },
  includeRows: [
    {
      title: { en: "Object codes", zh: "产品编号" },
      body: {
        en: "The code beside each object, for example HW-016, or the collection name if you need the full range.",
        zh: "每件产品旁的编号，例如 HW-016；如需整个系列，请写明系列名称。",
      },
    },
    {
      title: { en: "Quantities", zh: "数量" },
      body: {
        en: "The number of pieces you are considering, so the reply can match the request.",
        zh: "计划采购的数量，便于我们按需求回复。",
      },
    },
    {
      title: { en: "Destination", zh: "目的地" },
      body: {
        en: "The city or port the order would ship to.",
        zh: "订单计划发往的城市或港口。",
      },
    },
  ],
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
