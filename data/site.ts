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
    en: "Five collections, thirty-nine pieces, described in English and Chinese.",
    zh: "五大系列，三十九件单品，均配中英文描述。",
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
    en: "Storage, open air, furniture, light, and the kitchen.",
    zh: "收纳、户外、家具、灯光与厨房。",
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
  keptTitle: { en: "How the catalogue is kept", zh: "目录如何整理" },
  keptRows: [
    {
      title: { en: "English and Chinese", zh: "中英文并列" },
      body: {
        en: "Every object carries two descriptions, written from the same material and use notes.",
        zh: "每件单品都配两段描述，依据同一份材质与用途资料撰写。",
      },
    },
    {
      title: { en: "More than one view", zh: "多角度图片" },
      body: {
        en: "Each object is photographed from two or three angles.",
        zh: "每件单品都提供两到三个角度的图片。",
      },
    },
    {
      title: { en: "The trade desk", zh: "商务对接" },
      body: {
        en: "Write to contact@hudsonwilsonliving.com with the object codes you need.",
        zh: "请将所需产品编号发送至 contact@hudsonwilsonliving.com。",
      },
    },
  ],
  closeTitle: { en: "Trade enquiries", zh: "商务咨询" },
  closeLede: {
    en: "Send the object codes and the destination. We answer from this address.",
    zh: "发送产品编号与目的地，我们将通过同一邮箱回复。",
  },
};

export const productsCopy = {
  title: { en: "The collection", zh: "产品系列" },
  lede: {
    en: "Thirty-nine objects in five collections, with English and Chinese descriptions.",
    zh: "五大系列，三十九件单品，均配中英文描述。",
  },
  allLabel: { en: "All objects", zh: "全部产品" },
  objectCount: { en: "objects", zh: "件" },
  enquire: { en: "Enquire about this object", zh: "咨询此产品" },
  close: { en: "Close", zh: "关闭" },
  categoryLabel: { en: "Collection", zh: "系列" },
  codeLabel: { en: "Code", zh: "编号" },
  viewLabel: { en: "View object", zh: "查看产品" },
  closeTitle: { en: "Need the full line list?", zh: "需要完整产品清单？" },
  closeLede: {
    en: "Write to the trade desk with the collections you need.",
    zh: "请将所需系列发送至商务邮箱。",
  },
};

export const aboutCopy = {
  title: { en: "The house of Hudson Wilson", zh: "Hudson Wilson 之家" },
  lede: {
    en: "A home and lifestyle catalogue for storage, outdoor living, furniture, lighting, and the kitchen.",
    zh: "面向家居与生活方式的目录，覆盖收纳、户外、家具、灯具与厨房。",
  },
  introTitle: { en: "A catalogue, kept slow", zh: "慢慢整理的目录" },
  imageCaption: {
    en: "Light grey sintered stone, black steel.",
    zh: "浅灰岩板与黑色钢。",
  },
  introBody: [
    {
      en: "Hudson Wilson Living gathers everyday objects and presents them plainly: what each one is made of, what it holds, and where it belongs.",
      zh: "Hudson Wilson Living 收集日常物件，并以直接的方式呈现：材质是什么，能装什么，适合放在哪里。",
    },
    {
      en: "The collection began with the parts of a home that do the quiet work: boxes, bins, racks, lamps, tables, and the tools that keep them in order.",
      zh: "系列从家中那些安静工作的部分开始：收纳箱、垃圾桶、架子、灯具、桌子，以及让它们保持秩序的工具。",
    },
    {
      en: "Every entry is written in English and Chinese, with two or three photographs of the object itself.",
      zh: "每条产品信息都以中英文撰写，并附上两到三张产品实拍图。",
    },
  ],
  holdsTitle: { en: "What the house holds", zh: "目录包含什么" },
  holdsNote: {
    en: "Five groups, thirty-nine objects.",
    zh: "五个类别，三十九件单品。",
  },
  chooseTitle: { en: "How objects are chosen", zh: "如何挑选物件" },
  chooseRows: [
    {
      title: { en: "Material", zh: "材质" },
      body: {
        en: "A material that suits the job: PP and ABS for wet rooms, aluminium for folding, oak and sintered stone for the table.",
        zh: "让材质对应用途：潮湿空间使用 PP 与 ABS，折叠件使用铝合金，餐桌使用橡木与岩板。",
      },
    },
    {
      title: { en: "Use", zh: "用途" },
      body: {
        en: "A clear job, stated in the description, without a list of features the object does not have.",
        zh: "用途写清楚，不罗列产品并不具备的功能。",
      },
    },
    {
      title: { en: "Clarity", zh: "清晰" },
      body: {
        en: "One name, one code, one set of photographs, and the same facts in both languages.",
        zh: "一个名称、一个编号、一组图片，中英文信息保持一致。",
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
  note: {
    en: "There is no form on this page. Your email client opens with the address already filled in.",
    zh: "本页不设表单，点击邮箱链接即可在邮件客户端中撰写。",
  },
};

export const footerCopy = {
  tagline: {
    en: "A home and lifestyle catalogue in English and Chinese.",
    zh: "一份中英文并列的家居与生活目录。",
  },
  collectionHeading: { en: "Collection", zh: "产品系列" },
  houseHeading: { en: "House", zh: "关于" },
  contactHeading: { en: "Contact", zh: "联系" },
  legal: { en: "© 2026 Hudson Wilson Living", zh: "© 2026 Hudson Wilson Living" },
  languageNote: { en: "English and Chinese", zh: "中英文" },
};
