export type Locale = "en" | "zh";

export interface LocalizedText {
  en: string;
  zh: string;
}

export type CategoryId = "storage" | "outdoor" | "furniture" | "lighting" | "appliances" | "kitchen";

export interface Category {
  id: CategoryId;
  name: LocalizedText;
  descriptor: LocalizedText;
}

export interface Product {
  slug: string;
  code: string;
  category: CategoryId;
  name: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  images: string[];
}

export const categories: Category[] = [
  {
    "id": "storage",
    "name": {
      "en": "Storage and organisation",
      "zh": "收纳与整理"
    },
    "descriptor": {
      "en": "Boxes, bins, racks and cleaning tools for the parts of the home that hold everything else.",
      "zh": "收纳箱、垃圾桶、鞋架与清洁工具，安放家中日常。"
    }
  },
  {
    "id": "outdoor",
    "name": {
      "en": "Outdoor and garden",
      "zh": "户外与园艺"
    },
    "descriptor": {
      "en": "Folding furniture, tents, picnic goods and hand tools for open air.",
      "zh": "折叠家具、帐篷、野餐用品与园艺手工具。"
    }
  },
  {
    "id": "furniture",
    "name": {
      "en": "Furniture",
      "zh": "家具"
    },
    "descriptor": {
      "en": "Sofas, tables, beds and cabinets in oak, sintered stone and matte metal.",
      "zh": "沙发、餐桌、床与储物柜，使用橡木、岩板与哑光金属。"
    }
  },
  {
    "id": "lighting",
    "name": {
      "en": "Lighting",
      "zh": "灯具"
    },
    "descriptor": {
      "en": "Ceiling, desk, floor, wall and garden lights, with the fittings that hold them.",
      "zh": "吸顶灯、台灯、落地灯、壁灯与庭院灯，以及安装配件。"
    }
  },
  {
    "id": "appliances",
    "name": {
      "en": "Small appliances",
      "zh": "小家电"
    },
    "descriptor": {
      "en": "Kettle, air fryer, vacuum, fan, humidifier, hair dryer, iron, toaster and coffee machine.",
      "zh": "电水壶、空气炸锅、吸尘器、风扇、加湿器、电吹风、熨斗、烤面包机与咖啡机。"
    }
  },
  {
    "id": "kitchen",
    "name": {
      "en": "Kitchen and dining",
      "zh": "厨房与餐桌"
    },
    "descriptor": {
      "en": "Cookware, tableware, drinkware, cutlery, kitchen tools and kitchen storage for the working kitchen.",
      "zh": "锅具、餐具、水具、刀叉、厨房工具与厨房收纳，服务于日常烹饪与餐桌。"
    }
  }
];

export const products: Product[] = [
  {
    "slug": "stackable-storage-box",
    "code": "HW-001",
    "category": "storage",
    "name": {
      "en": "Stackable Storage Box",
      "zh": "可堆叠储物箱"
    },
    "summary": {
      "en": "A clear, stackable box with a reinforced frame, folding lid and hidden side handles.",
      "zh": "半透明可堆叠收纳箱，带加固边框、折叠盖与隐藏式侧提手。"
    },
    "description": {
      "en": "Home storage box made of semi-transparent matte PP plastic with a reinforced gray-white frame. Large capacity, foldable lid, hidden side handles and sturdy hinges. The box is stackable, helping to save closet and home storage space; the semi-transparent body makes it easy to identify contents quickly. Ideal for clothes, quilts, toys, books and sundries, suitable for bedrooms, closets, living rooms and studies.",
      "zh": "家庭储物箱，采用半透明磨砂 PP 塑料材质，灰白色加固边框，大容量设计，带可折叠盖、隐藏式侧边提手与加固铰链。箱体结构稳固，可堆叠收纳，节省衣柜与家居空间；半透明盒身便于快速识别内部物品。适合存放衣物、棉被、玩具、书籍、杂物等，适用于卧室、衣柜、客厅、书房等多种居家场景。"
    },
    "images": [
      "/images/catalog/stackable-storage-box/01.webp",
      "/images/catalog/stackable-storage-box/02.webp",
      "/images/catalog/stackable-storage-box/03.webp"
    ]
  },
  {
    "slug": "pedal-trash-bin",
    "code": "HW-002",
    "category": "storage",
    "name": {
      "en": "Pedal Trash Bin",
      "zh": "脚踏式垃圾桶"
    },
    "summary": {
      "en": "A round matte bin with a slow-closing lid and a removable inner bucket.",
      "zh": "圆润哑光垃圾桶，缓降翻盖与可拆卸内桶。"
    },
    "description": {
      "en": "Home pedal trash bin made of high-quality matte plastic with a simple and round appearance, suitable for modern home environments. Equipped with a slow-closing lid for quiet opening and closing; the foot pedal allows hands-free operation for better hygiene. The removable inner bucket makes garbage bag replacement and daily cleaning easier. The hidden handle allows convenient movement. Suitable for living rooms, bedrooms, kitchens, bathrooms and other spaces.",
      "zh": "家用脚踏式垃圾桶，采用优质哑光塑料材质，外观简约圆润，适合现代家居环境。配备缓降翻盖，开合安静；脚踏式开关无需手部接触，使用更卫生。桶身带可拆卸内桶，方便清理垃圾袋与日常清洗；隐藏式提手设计，移动轻松。适合放置于客厅、卧室、厨房、卫生间等空间。"
    },
    "images": [
      "/images/catalog/pedal-trash-bin/01.webp",
      "/images/catalog/pedal-trash-bin/02.webp",
      "/images/catalog/pedal-trash-bin/03.webp"
    ]
  },
  {
    "slug": "foldable-laundry-basket",
    "code": "HW-003",
    "category": "storage",
    "name": {
      "en": "Foldable Laundry Basket",
      "zh": "可折叠脏衣篓"
    },
    "summary": {
      "en": "An Oxford-fabric basket with dual handles and a reinforced base, flat when empty.",
      "zh": "牛津布脏衣篓，双提手与加固底片，不用时可折平。"
    },
    "description": {
      "en": "Foldable home laundry basket made of lightweight and durable Oxford fabric, with a large-capacity body suitable for storing dirty clothes, towels and household items. The dual top handles make it easy to carry, while the thin metal frame keeps the opening stable for convenient access. The reinforced base provides steady placement. When not in use, it can be folded flat to save space in the bathroom, bedroom, laundry area or hotel room.",
      "zh": "家用可折叠脏衣篓，采用轻便耐磨的牛津布材质，大容量袋身设计，适合收纳换洗衣物、毛巾与家居杂物。上方双提手搬运方便，细金属支架支撑袋口，取用衣物更顺手；底部带加固衬片，放置更稳固。不用时可折叠收纳，节省衣柜、浴室和阳台空间。适用于浴室、卧室、洗衣区及酒店客房。"
    },
    "images": [
      "/images/catalog/foldable-laundry-basket/01.webp",
      "/images/catalog/foldable-laundry-basket/02.webp",
      "/images/catalog/foldable-laundry-basket/03.webp"
    ]
  },
  {
    "slug": "hanger-and-hook-set",
    "code": "HW-004",
    "category": "storage",
    "name": {
      "en": "Hanger and Hook Set",
      "zh": "衣架与挂钩组合"
    },
    "summary": {
      "en": "A wide-shoulder hanger with a 360° top hook and a lower rail for ties and bags.",
      "zh": "宽肩圆弧衣架，360° 旋转挂钩与下方横向收纳挂扣。"
    },
    "description": {
      "en": "Home hanger and hook combination with a matte plastic body and metal hooks. The wide-shouldered curved hanger design helps reduce shoulder creases on clothes. The top metal hook rotates 360° for easy access; the integrated lower hooks and horizontal rod allow hanging ties, scarves, bags, belts and small items at the same time. With smooth edges and durable construction, it is suitable for wardrobes, cloakrooms, entryways and bedrooms.",
      "zh": "家用衣架与挂钩组合，采用哑光塑料主体与金属挂钩结构，宽肩圆弧衣架设计，可减少衣物肩部变形。顶部金属挂钩支持 360° 旋转，取挂更顺手；下方集成挂扣与横向挂钩，可同时悬挂领带、围巾、包包、腰带和小物件。衣架边缘圆润，结实耐用，适合衣柜、衣帽间、玄关和卧室使用。"
    },
    "images": [
      "/images/catalog/hanger-and-hook-set/01.webp",
      "/images/catalog/hanger-and-hook-set/02.webp",
      "/images/catalog/hanger-and-hook-set/03.webp"
    ]
  },
  {
    "slug": "multi-layer-shoe-rack",
    "code": "HW-005",
    "category": "storage",
    "name": {
      "en": "Multi-layer Shoe Rack",
      "zh": "多层鞋架"
    },
    "summary": {
      "en": "An open shoe rack in matte plastic and slim metal tube, expandable by layer.",
      "zh": "哑光塑料与细金属管组合的开放式鞋架，可按需扩展层架。"
    },
    "description": {
      "en": "Multi-layer home shoe rack with matte plastic shelves and thin metal tube supports, featuring a simple yet stable structure. The open layered design keeps shoes visible and easy to access; each flat shelf is suitable for sneakers, slippers, leather shoes and children’s shoes. Non-slip foot pads provide stable placement, and the rack can be expanded as needed. Ideal for entryways, shoe cabinets, bedrooms and balconies.",
      "zh": "家用多层鞋架，采用哑光塑料搁板与细金属管支架组合，结构简约稳固。开放式分层设计，收纳鞋子一目了然，方便取放；每层搁板平整承重，适合放置运动鞋、拖鞋、皮鞋和儿童鞋。底部带防滑脚垫，放置更稳定；可根据需要扩展层架，适合玄关、鞋柜、卧室和阳台使用。"
    },
    "images": [
      "/images/catalog/multi-layer-shoe-rack/01.webp",
      "/images/catalog/multi-layer-shoe-rack/02.webp",
      "/images/catalog/multi-layer-shoe-rack/03.webp"
    ]
  },
  {
    "slug": "bathroom-shelf",
    "code": "HW-006",
    "category": "storage",
    "name": {
      "en": "Bathroom Shelf",
      "zh": "浴室置物架"
    },
    "summary": {
      "en": "A two-tier ABS shelf with a draining tray and no-drill adhesive mounting.",
      "zh": "双层 ABS 浴室置物架，镂空沥水底托与免打孔背胶安装。"
    },
    "description": {
      "en": "Bathroom shelf made of high-quality ABS plastic, waterproof and moisture-resistant, suitable for humid bathroom environments. The double-open design allows shampoo, shower gel and skincare bottles to be placed on the upper shelf, while towels, soap and small items can be stored on the lower shelf. The hollow drainage tray allows water to drain easily, and the rounded guardrail prevents items from slipping. The no-drill adhesive installation is strong and wall-friendly. Suitable for bathrooms, washrooms, vanities and shower areas.",
      "zh": "浴室置物架，采用优质 ABS 塑料材质，防水防潮，适合浴室潮湿环境。双层开放式设计，上层可放置洗发水、沐浴露、护肤瓶等洗护用品，下层可收纳毛巾、香皂和小物件。镂空沥水底托便于排水，圆角护栏防止物品滑落；免打孔背胶安装，粘贴牢固，不伤墙面。适合浴室、卫生间、洗手台和淋浴区使用。"
    },
    "images": [
      "/images/catalog/bathroom-shelf/01.webp",
      "/images/catalog/bathroom-shelf/02.webp",
      "/images/catalog/bathroom-shelf/03.webp"
    ]
  },
  {
    "slug": "cleaning-tool-set",
    "code": "HW-007",
    "category": "storage",
    "name": {
      "en": "Cleaning Tool Set",
      "zh": "清洁工具套装"
    },
    "summary": {
      "en": "A flat mop, broom, dustpan and brushes for floors, surfaces and corners.",
      "zh": "含平板拖把、扫把、簸箕与多用途刷的日常清洁套装。"
    },
    "description": {
      "en": "Home cleaning tool set includes a flat mop, broom, dustpan and multi-purpose brushes, suitable for daily cleaning of floors, surfaces, gaps and bathrooms. The flat mop uses a microfiber pad for strong water absorption and decontamination; the broom has dense bristles for thorough dust and debris removal; the dustpan features a rounded edge that sits close to the floor for cleaner pickup; the long and short-handled brushes are suitable for gaps, walls, floors and corners. The tool bodies are lightweight or adjustable for comfortable handling and compact storage.",
      "zh": "家用清洁工具套装，包含平板拖把、扫把、簸箕及多用途刷子，适用于日常地面、桌面、缝隙和卫生间清洁。拖把采用超细纤维拖布，吸水去污能力强；扫把刷毛密集，清扫灰尘碎屑更彻底；簸箕带圆角铲口，贴合地面更干净；长短柄刷子分别适合缝隙、墙面、地面和角落清洁。工具杆身多为可伸缩或轻质结构，握持顺手，收纳后不占空间。"
    },
    "images": [
      "/images/catalog/cleaning-tool-set/01.webp",
      "/images/catalog/cleaning-tool-set/02.webp",
      "/images/catalog/cleaning-tool-set/03.webp"
    ]
  },
  {
    "slug": "camping-folding-chair",
    "code": "HW-008",
    "category": "outdoor",
    "name": {
      "en": "Camping Folding Chair",
      "zh": "户外露营折叠椅"
    },
    "summary": {
      "en": "A thickened Oxford seat on an aluminium frame, folding flat for carrying.",
      "zh": "加厚牛津布椅面与铝合金支架，交叉折叠后体积小巧。"
    },
    "description": {
      "en": "Outdoor camping folding chair with a thickened Oxford fabric seat and aluminum alloy frame, sturdy and durable for camping, picnics, patios, balconies and outdoor leisure. The widened seat and low curved backrest provide comfortable seating; the cross-folding structure is easy to operate, opens quickly, and folds into a compact size for convenient carrying and storage. Non-slip foot pads ensure stable placement, and the top fabric handle makes it easy to carry.",
      "zh": "户外露营折叠椅，采用加厚牛津布椅面与铝合金支架，结实耐用，适合露营、野餐、庭院、阳台和户外休闲使用。加宽座面配合低背弧形椅背，坐感舒适；交叉折叠结构操作简单，展开迅速，折叠后体积小巧，便于携带和存放。椅脚带防滑脚垫，放置更稳定；顶部织带提手方便拎取。"
    },
    "images": [
      "/images/catalog/camping-folding-chair/01.webp",
      "/images/catalog/camping-folding-chair/02.webp",
      "/images/catalog/camping-folding-chair/03.webp"
    ]
  },
  {
    "slug": "picnic-table",
    "code": "HW-009",
    "category": "outdoor",
    "name": {
      "en": "Picnic Table",
      "zh": "户外野餐桌"
    },
    "summary": {
      "en": "A folding table with a waterproof top, locking legs and non-slip feet.",
      "zh": "防水桌面与锁扣交叉桌腿，折叠后便于车载携带。"
    },
    "description": {
      "en": "Outdoor picnic table with a waterproof tabletop and aluminum alloy frame, suitable for camping, picnics, patios, balconies and outdoor leisure. The rectangular tabletop provides ample space for placing items, while the rounded edges offer safer use. The cross legs provide stable support, with lock adjustment and non-slip foot pads for reliable placement. It is easy to fold, opens quickly, and folds into a compact size for convenient car trunk storage and carrying.",
      "zh": "户外野餐桌，采用防水桌面与铝合金支架，适合露营、野餐、庭院、阳台和户外休闲使用。矩形桌面提供充足摆放空间，圆润边角使用更安全；交叉桌腿结构稳固，带锁扣调节和防滑脚垫，放置更可靠。折叠操作简单，展开迅速，折叠后体积小巧，便于车载携带与存放。"
    },
    "images": [
      "/images/catalog/picnic-table/01.webp",
      "/images/catalog/picnic-table/02.webp",
      "/images/catalog/picnic-table/03.webp"
    ]
  },
  {
    "slug": "picnic-mat",
    "code": "HW-010",
    "category": "outdoor",
    "name": {
      "en": "Picnic Mat",
      "zh": "户外野餐垫"
    },
    "summary": {
      "en": "A waterproof, wear-resistant mat with corner loops and a matching carry bag.",
      "zh": "防水耐磨野餐垫，四角带固定挂环并配同色收纳袋。"
    },
    "description": {
      "en": "Outdoor picnic mat / moisture-proof pad made of waterproof and wear-resistant fabric, suitable for camping, picnics, beaches, parks, patios and family leisure. When unfolded, it provides ample space for placing food, resting and children’s activities. The surface is easy to clean, and the moisture-proof layer helps reduce ground humidity. The four corners have fixed loops for use with ground nails; the edged binding improves durability. After folding, it is compact and can be stored in the matching carry bag for easy portability.",
      "zh": "户外野餐垫 / 防潮垫，采用防水耐磨面料，适合露营、野餐、沙滩、公园、庭院和家庭休闲使用。展开后面积充足，可用于铺垫餐食、休息和儿童活动；表面易清洁，防潮层可减少地面湿气。四角带固定挂环，可配合地钉固定；边缘包边结实，提升耐用性。折叠后体积小巧，可装入同色收纳袋，便于携带和存放。"
    },
    "images": [
      "/images/catalog/picnic-mat/01.webp",
      "/images/catalog/picnic-mat/02.webp",
      "/images/catalog/picnic-mat/03.webp"
    ]
  },
  {
    "slug": "camping-tent",
    "code": "HW-011",
    "category": "outdoor",
    "name": {
      "en": "Camping Tent",
      "zh": "户外露营帐篷"
    },
    "summary": {
      "en": "A double-layer tent with a waterproof fly, breathable inner and aluminium poles.",
      "zh": "双层结构露营帐篷，防水外帐、透气内帐与铝合金支架。"
    },
    "description": {
      "en": "Outdoor camping tent with a waterproof outer fly and breathable inner tent, suitable for family camping, car camping, park leisure and lightweight outdoor activities. The double-layer structure helps reduce rain and moisture, while the breathable mesh inner tent improves air circulation. The aluminum alloy poles are stable and lightweight, and the setup process is relatively simple. The arched entrance allows easy access, and the four corners come with fixed loops, guy lines and ground nails for better wind stability. When folded, it fits into a carry bag for convenient car trunk storage.",
      "zh": "户外露营帐篷，采用防水外帐与透气内帐组合，适合家庭露营、自驾露营、公园休闲和轻量户外使用。双层结构可减少雨水与湿气影响，内帐透气网纱有助于空气流通；铝合金支架稳固轻便，搭建操作较简单。拱形门洞出入方便，四角带固定挂点、防风绳和地钉，提升抗风稳定性；折叠后可装入收纳袋，便于车载携带。"
    },
    "images": [
      "/images/catalog/camping-tent/01.webp",
      "/images/catalog/camping-tent/02.webp",
      "/images/catalog/camping-tent/03.webp"
    ]
  },
  {
    "slug": "garden-tool-set",
    "code": "HW-012",
    "category": "outdoor",
    "name": {
      "en": "Garden Tool Set",
      "zh": "园艺工具套装"
    },
    "summary": {
      "en": "Hand tools for digging, loosening, pruning and potting, with a storage bag.",
      "zh": "含园艺铲、叉、修枝剪与松土耙的手工具套装，配收纳袋。"
    },
    "description": {
      "en": "Non-electric gardening tool set, suitable for home gardens, balconies, patios and indoor plant care. The set includes hand tools such as a garden trowel, garden fork, pruning shears, garden scissors and cultivator rake, which can be used for digging, soil turning, loosening soil, pruning branches, arranging pots and garden maintenance. The tools feature metal working heads and non-slip handles for comfortable grip and easy operation; some tools have reinforced connections for improved durability. The matching storage bag allows organized storage and convenient carrying, and the set is compact when stored.",
      "zh": "非电动园艺工具套装，适合家庭花园、阳台、庭院和室内盆栽养护。套装包含园艺铲、园艺叉、修枝剪、园艺剪、松土耙等手工具，可用于铲土、翻土、松土、修剪枝条、整理盆栽和庭院维护。工具采用金属工作头与防滑手柄，握持顺手，操作省力；部分工具带加固连接处，提升耐用性。配套收纳袋便于分类存放和携带，收纳后不占空间。"
    },
    "images": [
      "/images/catalog/garden-tool-set/01.webp",
      "/images/catalog/garden-tool-set/02.webp",
      "/images/catalog/garden-tool-set/03.webp"
    ]
  },
  {
    "slug": "bbq-grill",
    "code": "HW-013",
    "category": "outdoor",
    "name": {
      "en": "BBQ Grill",
      "zh": "户外烧烤架"
    },
    "summary": {
      "en": "A folding charcoal grill with a stainless steel rack and a lower charcoal tray.",
      "zh": "不锈钢烤网与下方炭槽的折叠户外烧烤架。"
    },
    "description": {
      "en": "Outdoor BBQ grill with a stainless steel grilling rack and metal frame, suitable for camping, picnics, patios, balconies and family outdoor barbecues. The rectangular grilling area provides ample space for skewers, vegetables, meat and grill pans. The charcoal tray is located below for easy charcoal placement and heat management. The cross legs offer stable support, while lockable buckles and non-slip foot pads improve safety during use. It is easy to fold, opens quickly, and folds into a compact size for convenient car trunk storage and carrying.",
      "zh": "户外烧烤架，采用不锈钢烤网与金属支架，适合露营、野餐、庭院、阳台和家庭户外烧烤使用。矩形烤网提供充足烧烤面积，可放置烤串、蔬菜、肉类和烤盘；炭槽位于下方，便于放置木炭与调节炭火。交叉桌腿结构稳固，带锁扣固定和防滑脚垫，使用更安心。折叠操作简单，展开迅速，折叠后体积小巧，便于车载携带和存放。"
    },
    "images": [
      "/images/catalog/bbq-grill/01.webp",
      "/images/catalog/bbq-grill/02.webp",
      "/images/catalog/bbq-grill/03.webp"
    ]
  },
  {
    "slug": "two-seater-sofa",
    "code": "HW-014",
    "category": "furniture",
    "name": {
      "en": "Two-Seater Sofa",
      "zh": "双人沙发"
    },
    "summary": {
      "en": "A fabric sofa with rounded arms, high-resilience cushions and a low back.",
      "zh": "耐磨布艺双人沙发，圆润扶手、高回弹坐垫与低矮靠背。"
    },
    "description": {
      "en": "Modern minimalist two-seater sofa made of durable fabric with a soft touch, suitable for living rooms, bedrooms, apartments and small spaces. The rounded armrests and high-resilience cushions provide comfortable seating, while the low backrest offers a clean, lightweight look. The sofa has a stable structure and supportive cushions; some models include hidden storage for blankets, pillows and daily items. The sturdy sofa legs ensure stable placement and the design blends easily with different home styles.",
      "zh": "现代简约双人沙发，采用耐磨布艺面料，触感细腻，适合客厅、卧室、公寓和小户型空间使用。圆润扶手配合高回弹坐垫，坐感舒适；低矮靠背线条简洁，视觉轻盈。沙发结构稳固，坐垫承托性好，部分款式带隐藏式收纳空间，方便收纳毛毯、抱枕和日常小物。沙发脚结实稳定，整体易搭配不同家居风格。"
    },
    "images": [
      "/images/catalog/two-seater-sofa/01.webp",
      "/images/catalog/two-seater-sofa/02.webp",
      "/images/catalog/two-seater-sofa/03.webp"
    ]
  },
  {
    "slug": "coffee-table",
    "code": "HW-015",
    "category": "furniture",
    "name": {
      "en": "Coffee Table",
      "zh": "茶几"
    },
    "summary": {
      "en": "A two-tier table in a dark stone-effect top on a black metal frame.",
      "zh": "深灰仿石纹双层茶几，配黑色金属框架。"
    },
    "description": {
      "en": "Modern minimalist coffee table with a dark gray stone-effect tabletop and black metal frame, suitable for living rooms, apartments, small spaces and office reception areas. The rectangular tabletop is spacious and smooth, ideal for tea sets, books, cups and small decorations. The open double-layer structure provides extra storage for remote controls, magazines and daily items. The rounded edges offer safer use, while the sturdy metal frame ensures durability. The slender legs and cross beams improve load-bearing, and the simple design matches easily with sofas, TV cabinets and various home styles.",
      "zh": "现代简约茶几，采用深灰色仿石纹桌面与黑色金属框架，适合客厅、公寓、小户型和办公接待区使用。长方形桌面宽敞平整，可放置茶具、书本、杯具和小型摆件；双层开放结构提供额外收纳空间，便于整理遥控器、杂志和日常小物。圆角设计使用更安全，金属框架稳固耐用，细桌腿与横梁连接提升整体承重。外观简洁，易搭配沙发、电视柜和不同家居风格。"
    },
    "images": [
      "/images/catalog/coffee-table/01.webp",
      "/images/catalog/coffee-table/02.webp",
      "/images/catalog/coffee-table/03.webp"
    ]
  },
  {
    "slug": "dining-table-and-chairs",
    "code": "HW-016",
    "category": "furniture",
    "name": {
      "en": "Dining Table and Chairs",
      "zh": "餐桌椅套装"
    },
    "summary": {
      "en": "A sintered-stone table with four off-white upholstered chairs.",
      "zh": "浅灰岩板餐桌，配四把米白色软包餐椅。"
    },
    "description": {
      "en": "Modern minimalist dining table and chairs set. The table features a light grey matte sintered stone top with natural texture, scratch resistance and easy maintenance, supported by a sturdy black metal frame. The chairs are upholstered in off-white fabric with a comfortable high-density foam cushion. Rounded edges and a clean contemporary design make the set suitable for dining rooms, apartments, homestays and cafés.",
      "zh": "现代简约餐桌椅套装，采用浅灰哑光岩板桌面，纹理自然、耐磨防刮、易清洁，搭配稳固黑色金属桌腿。餐椅为米白色软包靠背与坐垫，填充饱满，坐感舒适，圆角细节更安全。整套风格简洁百搭，适合家庭餐厅、公寓、民宿及咖啡馆使用。"
    },
    "images": [
      "/images/catalog/dining-table-and-chairs/01.webp",
      "/images/catalog/dining-table-and-chairs/02.webp",
      "/images/catalog/dining-table-and-chairs/03.webp"
    ]
  },
  {
    "slug": "mattress",
    "code": "HW-017",
    "category": "furniture",
    "name": {
      "en": "Mattress",
      "zh": "床垫"
    },
    "summary": {
      "en": "A knitted-fabric mattress with a quilted surface and firm edge support.",
      "zh": "亲肤针织面料床垫，绗缝表面与稳固围边。"
    },
    "description": {
      "en": "Modern comfortable mattress with skin-friendly knitted fabric, soft and breathable surface, and detailed quilting that conforms to the body shape. The inner support structure is stable, with moderate resilience and firm edge support, suitable for bedrooms, apartments, homestays and hotel rooms.",
      "zh": "现代舒适型床垫，采用亲肤针织面料，柔软透气，表面绗缝饱满，贴合身体曲线。内部支撑结构稳固，回弹适中，边缘围边整齐，久睡不易塌陷。适合卧室、公寓、民宿及酒店客房使用。"
    },
    "images": [
      "/images/catalog/mattress/01.webp",
      "/images/catalog/mattress/02.webp",
      "/images/catalog/mattress/03.webp"
    ]
  },
  {
    "slug": "upholstered-bed-frame",
    "code": "HW-018",
    "category": "furniture",
    "name": {
      "en": "Upholstered Bed Frame",
      "zh": "软包床架"
    },
    "summary": {
      "en": "An off-white faux-leather bed with a quilted headboard and slim black legs.",
      "zh": "米白色仿皮软包床架，绗缝床头与黑色细金属床脚。"
    },
    "description": {
      "en": "Modern minimalist upholstered bed frame in off-white faux leather with a soft, detailed quilted headboard. The low side rails create a light visual profile, while the slim black metal legs provide stable support and a clean contemporary look. Rounded edges improve safety, making it suitable for bedrooms, apartments, homestays and hotel rooms.",
      "zh": "现代简约软包床架，采用米白色仿皮面料，触感细腻，床头饱满绗缝，靠背舒适。床架结构稳固，床侧低矮，视觉轻盈，黑色细金属床脚提升离地感。圆角设计减少碰撞，适合卧室、公寓、民宿与酒店客房使用。"
    },
    "images": [
      "/images/catalog/upholstered-bed-frame/01.webp",
      "/images/catalog/upholstered-bed-frame/02.webp",
      "/images/catalog/upholstered-bed-frame/03.webp"
    ]
  },

  {
    "slug": "storage-cabinet",
    "code": "HW-020",
    "category": "furniture",
    "name": {
      "en": "Storage Cabinet",
      "zh": "储物柜"
    },
    "summary": {
      "en": "An oak-finish cabinet with hidden handles on a matte black metal frame.",
      "zh": "浅橡木色柜门与哑光黑金属框架，隐藏式拉手。"
    },
    "description": {
      "en": "Modern minimalist storage cabinet with light oak-finish doors and a matte black metal frame. The hidden handles create a clean, streamlined look, while the spacious interior provides room for books, decor, tableware and everyday items. Suitable for living rooms, entryways, study rooms and offices. The elevated base makes floor cleaning easier.",
      "zh": "现代简约储物柜，采用浅橡木色木纹柜门与哑光黑色金属框架，隐藏式拉手简洁利落。柜内空间充足，可收纳书籍、摆件、餐具及日常杂物，适合客厅、玄关、书房和办公区域使用。柜体结构稳固，底部离地设计便于清洁。"
    },
    "images": [
      "/images/catalog/storage-cabinet/01.webp",
      "/images/catalog/storage-cabinet/02.webp",
      "/images/catalog/storage-cabinet/03.webp"
    ]
  },
  {
    "slug": "tv-cabinet",
    "code": "HW-021",
    "category": "furniture",
    "name": {
      "en": "TV Cabinet",
      "zh": "电视柜"
    },
    "summary": {
      "en": "A low, elongated oak-finish cabinet with hidden handles and an elevated base.",
      "zh": "浅橡木色低矮电视柜，隐藏式拉手与离地底座。"
    },
    "description": {
      "en": "Modern minimalist TV cabinet with light oak-finish doors and a matte black metal frame. Its low, elongated profile creates a light visual presence, while hidden handles offer a clean look. The spacious interior provides storage for audio-visual equipment, cables, books and everyday items, making it suitable for living rooms, apartments and homestays. The elevated base allows easy floor cleaning.",
      "zh": "现代简约电视柜，采用浅橡木色木纹柜门与哑光黑色金属框架，长低矮比例，视觉轻盈。隐藏式拉手简洁利落，柜内空间充足，可收纳影音设备、线材、书籍与日常杂物，适合客厅、公寓和民宿使用。底部离地设计便于清洁，整体风格百搭。"
    },
    "images": [
      "/images/catalog/tv-cabinet/01.webp",
      "/images/catalog/tv-cabinet/02.webp",
      "/images/catalog/tv-cabinet/03.webp"
    ]
  },
  {
    "slug": "dining-chair",
    "code": "HW-040",
    "category": "furniture",
    "name": {
      "en": "Dining Chair",
      "zh": "餐椅"
    },
    "summary": {
      "en": "A moulded PP seat and back on solid beech legs with a metal brace.",
      "zh": "PP 一体成型座背，榉木实木椅腿与金属加固支架。"
    },
    "description": {
      "en": "Dining chair with a one-piece PP seat and back, solid beech legs and a metal reinforcement bracket. The ergonomic curved back provides comfortable support, while the smooth, dirt-resistant surface is easy to wipe clean. Solid wood legs keep the chair stable under load, assembly is simple, and the versatile style suits dining rooms, studies and cafés. Made from odour-free, environmentally friendly materials; suitable as a dining chair, desk chair, meeting chair or occasional side chair.",
      "zh": "餐椅采用 PP 一体成型座背，搭配榉木实木椅腿与金属加固支架。人体工学弧形靠背提供舒适支撑，表面光滑耐脏，擦拭打理简单；实木腿稳固承重，组装简易，风格百搭，适合餐厅、书房与咖啡厅使用。材质无异味、环保，可用作家用餐椅、书桌椅、洽谈椅与休闲边椅。"
    },
    "images": [
      "/images/catalog/dining-chair/01.webp",
      "/images/catalog/dining-chair/02.webp",
      "/images/catalog/dining-chair/03.webp"
    ]
  },
  {
    "slug": "led-ceiling-light",
    "code": "HW-022",
    "category": "lighting",
    "name": {
      "en": "LED Ceiling Light",
      "zh": "LED 吸顶灯"
    },
    "summary": {
      "en": "A thin flush-mount square light with a frosted diffuser and warm white output.",
      "zh": "超薄贴顶方形吸顶灯，磨砂发光面与暖白光。"
    },
    "description": {
      "en": "Modern square LED ceiling light with rounded corners and an ultra-thin flush-mount design. The white frosted diffuser and matte white narrow frame offer a clean, versatile look. The light is soft, even and comfortable in warm white, suitable for living rooms, bedrooms, study rooms, hallways, corridors and offices. The energy-efficient LED source is easy to install and helps reduce long-term electricity consumption.",
      "zh": "现代圆角方形 LED 吸顶灯，采用超薄贴顶设计，白色磨砂发光面搭配哑光白窄边框，外观简洁百搭。灯光柔和均匀，暖白光舒适不刺眼，适合客厅、卧室、书房、玄关、过道及办公空间使用。节能 LED 光源，安装方便，长期使用更省电。"
    },
    "images": [
      "/images/catalog/led-ceiling-light/01.webp",
      "/images/catalog/led-ceiling-light/02.webp",
      "/images/catalog/led-ceiling-light/03.webp"
    ]
  },
  {
    "slug": "led-desk-lamp",
    "code": "HW-023",
    "category": "lighting",
    "name": {
      "en": "LED Desk Lamp",
      "zh": "LED 台灯"
    },
    "summary": {
      "en": "A matte-white lamp with a round base, adjustable arm and rectangular diffuser.",
      "zh": "哑光白台灯，圆形底座、可调灯臂与矩形灯罩。"
    },
    "description": {
      "en": "Modern minimalist LED desk lamp with a clean matte-white finish. The round base offers stable support, the adjustable arm allows flexible positioning, and the rectangular diffuser provides soft, even lighting. Ideal for reading, studying, working and desktop illumination, its slim and versatile design fits bedrooms, study rooms and work areas.",
      "zh": "现代简约 LED 台灯，采用哑光白外观，圆形底座稳固简洁，灯臂可调节角度，矩形灯罩输出柔和均匀光线。适合阅读、学习、办公与桌面照明使用，造型轻薄百搭，易于融入卧室、书房和工作区。"
    },
    "images": [
      "/images/catalog/led-desk-lamp/01.webp",
      "/images/catalog/led-desk-lamp/02.webp",
      "/images/catalog/led-desk-lamp/03.webp"
    ]
  },
  {
    "slug": "floor-lamp",
    "code": "HW-024",
    "category": "lighting",
    "name": {
      "en": "Floor Lamp",
      "zh": "落地灯"
    },
    "summary": {
      "en": "A slim black pole with a cylindrical linen shade and a matte-black base.",
      "zh": "黑色细杆灯体，圆柱形亚麻灯罩与哑光黑底座。"
    },
    "description": {
      "en": "Modern minimalist floor lamp with a slim black metal pole and a matte-black round base for stable support. The cylindrical linen shade creates soft, diffused warm white light, making it suitable for living rooms, bedrooms, study rooms, homestays and hotel interiors. Its versatile design works well as additional ambient or decorative lighting.",
      "zh": "现代简约落地灯，采用黑色细杆灯体与哑光黑圆形底座，结构稳固、线条轻盈。圆柱形亚麻布艺灯罩透光柔和，暖白光营造舒适氛围，适合客厅、卧室、书房、民宿和酒店空间使用。外观百搭，可作为主照明补充或氛围装饰。"
    },
    "images": [
      "/images/catalog/floor-lamp/01.webp",
      "/images/catalog/floor-lamp/02.webp",
      "/images/catalog/floor-lamp/03.webp"
    ]
  },
  {
    "slug": "wall-lamp",
    "code": "HW-025",
    "category": "lighting",
    "name": {
      "en": "Wall Lamp",
      "zh": "壁灯"
    },
    "summary": {
      "en": "An oval matte-white diffuser on a clean metal backplate for halls and bathrooms.",
      "zh": "椭圆哑光白灯罩与简洁金属背板，适合走廊与浴室。"
    },
    "description": {
      "en": "Modern minimalist wall lamp with an oval matte-white diffuser and a clean metal backplate. The rounded, streamlined shade delivers soft and even warm white light, suitable for hallways, bedrooms, living rooms, bathrooms and hotel interiors. The wall-mounted design saves space while adding both illumination and decoration.",
      "zh": "现代简约壁灯，采用椭圆形哑光白灯罩与简洁金属背板，外观圆润干净。灯光柔和均匀，暖白光适合走廊、卧室、客厅、浴室辅助照明及酒店空间使用。贴墙安装节省空间，风格百搭，兼具照明与装饰效果。"
    },
    "images": [
      "/images/catalog/wall-lamp/01.webp",
      "/images/catalog/wall-lamp/02.webp",
      "/images/catalog/wall-lamp/03.webp"
    ]
  },
  {
    "slug": "glass-pendant-light",
    "code": "HW-026",
    "category": "lighting",
    "name": {
      "en": "Glass Pendant Light",
      "zh": "玻璃吊灯"
    },
    "summary": {
      "en": "A clear cylindrical glass shade with matte-black fittings and adjustable height.",
      "zh": "透明圆柱玻璃灯罩，哑光黑配件，安装高度可调。"
    },
    "description": {
      "en": "Modern minimalist single-head glass pendant lamp with a transparent cylindrical shade and matte-black metal fittings. The clean, streamlined design emits soft warm white light through the glass, making it suitable for dining areas, bars, hallways, bedrooms, homestays and hotels. The adjustable hanging height offers flexible installation while adding both illumination and decoration.",
      "zh": "现代简约单头玻璃吊灯，采用透明圆柱形玻璃灯罩与哑光黑金属配件，线条干净利落。暖白光透过玻璃形成柔和透光效果，适合餐厅、吧台、玄关、卧室、民宿和酒店空间使用。安装高度可调，造型百搭，兼具照明与装饰性。"
    },
    "images": [
      "/images/catalog/glass-pendant-light/01.webp",
      "/images/catalog/glass-pendant-light/02.webp",
      "/images/catalog/glass-pendant-light/03.webp"
    ]
  },
  {
    "slug": "decorative-string-light",
    "code": "HW-027",
    "category": "lighting",
    "name": {
      "en": "Decorative String Light",
      "zh": "装饰灯串"
    },
    "summary": {
      "en": "Warm white bulbs on a flexible black cord for rooms, gardens and displays.",
      "zh": "黑色细线体与透明圆形灯珠，暖白光，适合室内与庭院。"
    },
    "description": {
      "en": "Modern minimalist decorative string light with a black flexible cord and transparent round bulbs. The warm white light creates a soft, cozy atmosphere. The evenly spaced bulbs and pliable cord are easy to arrange, making it suitable for bedrooms, living rooms, balconies, gardens, parties, homestays and commercial window displays.",
      "zh": "现代简约装饰灯串，采用黑色细线体与透明圆形灯珠，暖白光柔和温馨。灯珠间距均匀，线体柔软易造型，适合卧室、客厅、阳台、庭院、节日派对、民宿和商业橱窗装饰使用。可根据空间需求灵活缠绕、悬挂或平铺布置。"
    },
    "images": [
      "/images/catalog/decorative-string-light/01.webp",
      "/images/catalog/decorative-string-light/02.webp",
      "/images/catalog/decorative-string-light/03.webp"
    ]
  },
  {
    "slug": "cloud-night-light",
    "code": "HW-028",
    "category": "lighting",
    "name": {
      "en": "Cloud Night Light",
      "zh": "云朵小夜灯"
    },
    "summary": {
      "en": "A soft silicone cloud that diffuses warm white light beside a bed.",
      "zh": "白色软胶云朵造型，暖白光柔和透出，适合床头夜起。"
    },
    "description": {
      "en": "Modern minimalist cloud-shaped night light with a white soft silicone casing. Its rounded, cute form and smooth matte surface create a gentle feel. The evenly diffused warm white light is comfortable and non-glaring, making it suitable for bedrooms, children’s rooms, bedside lighting, nighttime use and ambient decoration. It is lightweight, easy to place and ideal as a warm home accessory or gift.",
      "zh": "现代简约云朵造型小夜灯，采用白色软胶外壳，圆润可爱，表面细腻柔和。暖白光均匀透出，光线舒适不刺眼，适合卧室、儿童房、床头、夜起照明和氛围装饰使用。体积轻巧，摆放方便，可作为温馨家居小物或礼品。"
    },
    "images": [
      "/images/catalog/cloud-night-light/01.webp",
      "/images/catalog/cloud-night-light/02.webp",
      "/images/catalog/cloud-night-light/03.webp"
    ]
  },
  {
    "slug": "outdoor-garden-light",
    "code": "HW-029",
    "category": "lighting",
    "name": {
      "en": "Outdoor Garden Light",
      "zh": "户外庭院灯"
    },
    "summary": {
      "en": "A matte-black garden light with a weatherproof cap and flange mounting.",
      "zh": "哑光黑户外庭院灯，带防雨封盖与法兰盘安装。"
    },
    "description": {
      "en": "Modern outdoor garden light with a matte-black metal body and a transparent glass shade. The streamlined and robust structure, combined with a weatherproof top cover and bottom flange mounting, makes it suitable for gardens, pathways, patios, residential areas and villa exteriors. The warm white light creates a comfortable outdoor atmosphere while providing illumination, wayfinding and decoration.",
      "zh": "现代户外庭院灯，采用黑色哑光金属灯体与透明玻璃灯罩，结构简洁坚固。顶部防雨封盖与底部法兰盘安装设计，适合庭院、花园、步道、露台、小区园区和别墅户外照明使用。暖白光营造舒适庭院氛围，兼具照明、导向与装饰效果。"
    },
    "images": [
      "/images/catalog/outdoor-garden-light/01.webp",
      "/images/catalog/outdoor-garden-light/02.webp",
      "/images/catalog/outdoor-garden-light/03.webp"
    ]
  },
  {
    "slug": "lighting-fixture-accessories",
    "code": "HW-030",
    "category": "lighting",
    "name": {
      "en": "Lighting Fixture Accessories",
      "zh": "灯具安装配件"
    },
    "summary": {
      "en": "Powder-coated carbon steel brackets for installing and repairing light fixtures.",
      "zh": "碳钢喷塑灯罩支架与灯杆安装支架，用于灯具安装与替换。"
    },
    "description": {
      "en": "This product is a set of lighting fixture accessories, including a lampshade support frame and a lamp pole mounting bracket. It is suitable for installation, repair, and modification of pendant lights, table lamps, wall lamps, floor lamps, and some outdoor lighting fixtures. The bracket is made of carbon steel with a powder-coated finish, offering a stable support structure and standard mounting holes for easy assembly and replacement.",
      "zh": "本产品为灯具配套安装配件，包含灯罩支架骨架与灯杆安装支架，适用于吊灯、台灯、壁灯、落地灯及部分户外照明设备的安装、维修与改装。支架采用碳钢材质制作，表面经喷塑处理，结构稳固，安装孔位规整，便于灯具装配与替换使用。"
    },
    "images": [
      "/images/catalog/lighting-fixture-accessories/01.webp",
      "/images/catalog/lighting-fixture-accessories/02.webp",
      "/images/catalog/lighting-fixture-accessories/03.webp"
    ]
  },
  {
    "slug": "glass-electric-kettle",
    "code": "HW-031",
    "category": "appliances",
    "name": {
      "en": "Glass Electric Kettle",
      "zh": "玻璃电水壶"
    },
    "summary": {
      "en": "A heat-resistant glass kettle with stainless steel fittings and a cool-touch handle.",
      "zh": "耐热玻璃壶体，不锈钢连接件与黑色隔热手柄。"
    },
    "description": {
      "en": "This is a household electric kettle designed for fast and convenient boiling. It features a transparent heat-resistant glass body, stainless steel connectors, and a black heat-resistant handle and lid, making it suitable for daily water boiling, tea making, coffee preparation, and drinking. The kettle heats water quickly, is easy to operate, comfortable to hold, and simple to clean, making it ideal for home, office, and kitchen use.",
      "zh": "本产品为家用快速电水壶，采用透明耐热玻璃壶体，搭配不锈钢连接件、黑色隔热手柄与上盖，适合日常烧水、泡茶、冲饮等使用。壶体加热速度快，操作简单，手柄握持舒适，结构便于清洁，适合家庭、办公及厨房场景使用。"
    },
    "images": [
      "/images/catalog/glass-electric-kettle/01.webp",
      "/images/catalog/glass-electric-kettle/02.webp",
      "/images/catalog/glass-electric-kettle/03.webp"
    ]
  },
  {
    "slug": "air-fryer",
    "code": "HW-032",
    "category": "appliances",
    "name": {
      "en": "Air Fryer",
      "zh": "空气炸锅"
    },
    "summary": {
      "en": "A drawer-basket air fryer for heating, roasting and frying, easy to clean.",
      "zh": "抽屉式炸篮空气炸锅，适合加热、烘烤与炸制，内胆易清洁。"
    },
    "description": {
      "en": "This household air fryer features a drawer-type frying basket and is suitable for heating, roasting, and frying a variety of foods. It offers convenient daily cooking, with a simple control panel and an easy-to-clean basket and interior, making it ideal for home kitchen use.",
      "zh": "本产品为家用空气炸锅，采用抽屉式炸篮设计，适合加热、烘烤、炸制多种食材，日常烹饪方便快捷。产品操作界面简洁，内胆与炸篮便于清洁，适合家庭厨房使用。"
    },
    "images": [
      "/images/catalog/air-fryer/01.webp",
      "/images/catalog/air-fryer/02.webp",
      "/images/catalog/air-fryer/03.webp"
    ]
  },
  {
    "slug": "canister-vacuum-cleaner",
    "code": "HW-033",
    "category": "appliances",
    "name": {
      "en": "Canister Vacuum Cleaner",
      "zh": "卧式吸尘器"
    },
    "summary": {
      "en": "A low-profile vacuum on wheels for floors, carpets and sofa gaps.",
      "zh": "低重心机身与滚轮设计的卧式吸尘器，适合地面、地毯与沙发缝隙。"
    },
    "description": {
      "en": "This household vacuum cleaner features a low-profile body and rolling wheels for easy movement. It is suitable for cleaning floors, carpets, sofa gaps, and other indoor areas. The product has a clear suction interface and simple operation, helping to remove dust, debris, and common household contaminants.",
      "zh": "本产品为家用卧式吸尘器，采用低重心机身与滚轮设计，移动方便，适合地面、地毯、沙发缝隙及室内日常清洁。产品吸尘接口清晰，操作结构简洁，能够帮助清理灰尘、碎屑和常见家居污染物。"
    },
    "images": [
      "/images/catalog/canister-vacuum-cleaner/01.webp",
      "/images/catalog/canister-vacuum-cleaner/02.webp"
    ]
  },
  {
    "slug": "pedestal-fan",
    "code": "HW-034",
    "category": "appliances",
    "name": {
      "en": "Pedestal Fan",
      "zh": "落地电风扇"
    },
    "summary": {
      "en": "A floor fan with a circular grille, adjustable rod and stable base.",
      "zh": "圆形网罩落地电风扇，可调支杆与稳定底座。"
    },
    "description": {
      "en": "This household electric fan features a circular grille, fan blades, an adjustable support rod, and a stable base. It is suitable for indoor use in homes, offices, and similar environments. The product is easy to operate and provides consistent airflow for daily ventilation, cooling, and air circulation.",
      "zh": "本产品为家用落地式电风扇，采用圆形网罩、扇叶、可调支杆与稳定底座设计，适合家庭、办公室等室内场景使用。产品操作简单，风力送风范围稳定，可用于日常通风、降温及空气循环。"
    },
    "images": [
      "/images/catalog/pedestal-fan/01.webp",
      "/images/catalog/pedestal-fan/02.webp",
      "/images/catalog/pedestal-fan/03.webp"
    ]
  },
  {
    "slug": "humidifier",
    "code": "HW-035",
    "category": "appliances",
    "name": {
      "en": "Humidifier",
      "zh": "加湿器"
    },
    "summary": {
      "en": "A rounded cylindrical humidifier with a top-fill water tank.",
      "zh": "圆润圆柱机身加湿器，顶部水箱便于加水。"
    },
    "description": {
      "en": "This household humidifier features a rounded cylindrical body and a top-fill water tank for easy operation and refilling. It helps increase indoor humidity and reduce discomfort caused by dry air, making it suitable for bedrooms, living rooms, offices, and other indoor spaces.",
      "zh": "本产品为家用加湿器，采用圆润圆柱机身与顶部水箱设计，操作和加水方便。产品可增加室内空气湿度，缓解干燥环境带来的不适，适合卧室、客厅、办公室等室内空间使用。"
    },
    "images": [
      "/images/catalog/humidifier/01.webp",
      "/images/catalog/humidifier/02.webp",
      "/images/catalog/humidifier/03.webp"
    ]
  },
  {
    "slug": "hair-dryer",
    "code": "HW-036",
    "category": "appliances",
    "name": {
      "en": "Hair Dryer",
      "zh": "电吹风"
    },
    "summary": {
      "en": "A compact dryer with an integrated handle and stable airflow for daily styling.",
      "zh": "简约机身与一体化手柄电吹风，风力输出稳定。"
    },
    "description": {
      "en": "This household hair dryer features a compact body, an air outlet, and an integrated handle. It is suitable for daily hair drying, styling, and grooming. The product is easy to operate and delivers stable airflow for regular hair care.",
      "zh": "本产品为家用电吹风，采用简约机身、出风口与一体化手柄设计，适合日常干发、造型和整理头发。产品操作方便，风力输出稳定，可满足家庭日常护发与造型需求。"
    },
    "images": [
      "/images/catalog/hair-dryer/01.webp",
      "/images/catalog/hair-dryer/02.webp",
      "/images/catalog/hair-dryer/03.webp"
    ]
  },
  {
    "slug": "electric-iron",
    "code": "HW-037",
    "category": "appliances",
    "name": {
      "en": "Electric Iron",
      "zh": "电熨斗"
    },
    "summary": {
      "en": "A white iron with a black handle and a flat metal soleplate.",
      "zh": "白色简约机身、黑色手柄与平整金属熨烫底板。"
    },
    "description": {
      "en": "This household electric iron features a simple white body, a black handle, and a metal soleplate. It is suitable for daily clothing care and helps reduce wrinkles on fabrics. The product is easy to operate, with a flat metal soleplate for smooth contact with garments.",
      "zh": "本产品为家用电熨斗，采用白色简约机身、黑色手柄与金属熨烫底板，适合衣物日常熨烫。产品操作方便，底板接触面平整，可帮助减少衣物褶皱，适合家庭衣橱整理和衣物护理。"
    },
    "images": [
      "/images/catalog/electric-iron/01.webp",
      "/images/catalog/electric-iron/02.webp",
      "/images/catalog/electric-iron/03.webp"
    ]
  },
  {
    "slug": "toaster",
    "code": "HW-038",
    "category": "appliances",
    "name": {
      "en": "Toaster",
      "zh": "烤面包机"
    },
    "summary": {
      "en": "A two-slot toaster for sliced bread and breakfast.",
      "zh": "双槽烘烤结构烤面包机，适合吐司与早餐。"
    },
    "description": {
      "en": "This household toaster features a two-slot baking structure, suitable for toasting sliced bread and similar food items. It is easy to operate and ideal for breakfast preparation in home kitchens.",
      "zh": "本产品为家用烤面包机，采用双槽烘烤结构，适合烘烤吐司面包等切片食品。产品操作简单，便于早餐制作，适合家庭厨房使用。"
    },
    "images": [
      "/images/catalog/toaster/01.webp",
      "/images/catalog/toaster/02.webp",
      "/images/catalog/toaster/03.webp"
    ]
  },
  {
    "slug": "coffee-machine",
    "code": "HW-039",
    "category": "appliances",
    "name": {
      "en": "Coffee Machine",
      "zh": "咖啡机"
    },
    "summary": {
      "en": "A coffee maker with a brewing handle, drip tray and control panel.",
      "zh": "配冲煮手柄、接液托盘与操作面板的咖啡机。"
    },
    "description": {
      "en": "This household coffee maker features a modern body design, a brewing handle, water outlet, drip tray, and control panel. It is suitable for preparing espresso and related coffee drinks. The product has a clear structure and easy operation, making it ideal for home kitchens, offices, and similar indoor environments.",
      "zh": "本产品为家用咖啡机，采用现代机身设计，配备冲煮手柄、出水口、接液托盘和操作面板，适合制作浓缩咖啡及相关咖啡饮品。产品结构清晰，操作方便，适合家庭厨房、办公室等室内场景使用。"
    },
    "images": [
      "/images/catalog/coffee-machine/01.webp",
      "/images/catalog/coffee-machine/02.webp",
      "/images/catalog/coffee-machine/03.webp"
    ]
  },
  {
    "slug": "cookware-set",
    "code": "HW-041",
    "category": "kitchen",
    "name": {
      "en": "Cookware Set",
      "zh": "锅具套装"
    },
    "summary": {
      "en": "A stainless steel set with stockpot, saucepan, frying pan and milk pot.",
      "zh": "含汤锅、炖锅、煎锅与奶锅的不锈钢锅具套装。"
    },
    "description": {
      "en": "Modern household cookware set includes a stockpot, saucepan, frying pan and milk pot, suitable for frying, sautéing, boiling, stewing and braising. The stainless steel body delivers even heat distribution, while the heat-resistant handles and transparent glass lids offer comfortable grip and clear cooking visibility. The coordinated set is practical and easy to organize for home kitchens, apartments, homestays and hotels.",
      "zh": "现代家用锅具套装，包含汤锅、炖锅、煎锅和奶锅，适合日常煎、炒、炖、煮、焖等多种烹饪需求。锅体采用不锈钢材质，导热均匀，搭配隔热手柄与透明玻璃锅盖，握持舒适，便于观察烹饪状态。套装款式统一，收纳整齐，适合家庭厨房、公寓、民宿及酒店使用。"
    },
    "images": [
      "/images/catalog/cookware-set/01.webp",
      "/images/catalog/cookware-set/02.webp",
      "/images/catalog/cookware-set/03.webp"
    ]
  },
  {
    "slug": "ceramic-tableware-set",
    "code": "HW-042",
    "category": "kitchen",
    "name": {
      "en": "Ceramic Tableware Set",
      "zh": "白瓷餐具套装"
    },
    "summary": {
      "en": "A white porcelain set of bowls, plates and dishes with a smooth glaze.",
      "zh": "含碗、盘、碟的白瓷餐具套装，釉面细腻。"
    },
    "description": {
      "en": "Modern minimalist white ceramic tableware set includes bowls, plates and dishes, suitable for daily meals, gatherings, hotel table settings and homestay kitchens. The porcelain body is clean white with a smooth glaze and rounded edges. The simple and versatile design matches various table styles, while the practical set is easy to store and ideal for both home and commercial use.",
      "zh": "现代简约白瓷餐具套装，包含碗、盘、碟等多种器型，适合日常用餐、聚餐、酒店摆台及民宿厨房配置。瓷体洁白温润，釉面细腻，边缘圆润，器型简洁百搭，可与多种餐桌风格搭配。套装收纳方便，实用性强，是家庭餐桌与商业空间的常用餐具组合。"
    },
    "images": [
      "/images/catalog/ceramic-tableware-set/01.webp",
      "/images/catalog/ceramic-tableware-set/02.webp",
      "/images/catalog/ceramic-tableware-set/03.webp"
    ]
  },
  {
    "slug": "tritan-drinkware-set",
    "code": "HW-043",
    "category": "kitchen",
    "name": {
      "en": "Tritan Drinkware Set",
      "zh": "Tritan 饮水器具套装"
    },
    "summary": {
      "en": "A sports bottle, travel tumbler and cup in clear Tritan with silicone seals.",
      "zh": "含运动水瓶、随行杯与水杯的 Tritan 套装，配硅胶密封圈。"
    },
    "description": {
      "en": "Modern minimalist Tritan drinkware set includes a sports water bottle, a travel tumbler and a drinking cup, suitable for daily commuting, office work, fitness, outdoor activities and home use. The clear and lightweight body is paired with a silicone sealing ring and a non-slip protective sleeve for comfortable grip and easy portability. The simple and versatile design meets daily drinking, hydration and travel needs.",
      "zh": "现代简约 Tritan 饮水器具套装，包含运动水瓶、随行杯和水杯，适合日常通勤、办公、健身、户外出行及家庭使用。杯身通透轻盈，搭配硅胶密封圈与防滑杯底保护套，握持舒适，便于携带。器型简洁百搭，可满足饮水、运动补水和日常随行需求。"
    },
    "images": [
      "/images/catalog/tritan-drinkware-set/01.webp",
      "/images/catalog/tritan-drinkware-set/02.webp",
      "/images/catalog/tritan-drinkware-set/03.webp"
    ]
  },
  {
    "slug": "multi-tier-kitchen-rack",
    "code": "HW-044",
    "category": "kitchen",
    "name": {
      "en": "Multi-tier Kitchen Rack",
      "zh": "多层厨房收纳架"
    },
    "summary": {
      "en": "A metal frame with wood-grain shelves for condiments, pots and appliances.",
      "zh": "金属框架配木纹层板，分类收纳调料、锅具与小家电。"
    },
    "description": {
      "en": "Modern multi-tier kitchen storage rack with a metal frame and wood-grain shelves, offering a stable structure and ample storage space. The layered design helps organize condiment bottles, cups, pots, small appliances and kitchen accessories in categories. Easy to assemble and versatile in style, it is suitable for kitchens, dining rooms, living rooms and storage areas.",
      "zh": "现代多层厨房收纳架，采用金属框架与木纹置物层板，结构稳固，容量充足。多层设计可分类收纳调料瓶、杯具、锅具、小家电与厨房用品，帮助整理台面空间。安装方便，外观简约百搭，适合厨房、餐厅、客厅及储物区使用。"
    },
    "images": [
      "/images/catalog/multi-tier-kitchen-rack/01.webp",
      "/images/catalog/multi-tier-kitchen-rack/02.webp",
      "/images/catalog/multi-tier-kitchen-rack/03.webp"
    ]
  },
  {
    "slug": "kitchen-tool-set",
    "code": "HW-045",
    "category": "kitchen",
    "name": {
      "en": "Kitchen Tool Set",
      "zh": "厨房工具套装"
    },
    "summary": {
      "en": "Turner, slotted turner, whisk, ladle and rice paddle with silicone heads.",
      "zh": "含锅铲、漏铲、打蛋器、汤勺与饭勺的硅胶厨具套装。"
    },
    "description": {
      "en": "Modern kitchen hand tool set includes turner, slotted turner, whisk, soup ladle and rice paddle, suitable for daily cooking tasks such as frying, stirring, serving and mixing. The food-contact silicone heads are flexible, durable and gentle on cookware, while the comfortable handles with hanging holes allow easy storage. The coordinated set is ideal for home kitchens, apartments and homestays.",
      "zh": "现代厨房小工具套装，包含锅铲、漏铲、打蛋器、汤勺和饭勺，适合翻炒、煎烤、搅拌、盛汤和盛饭等日常烹饪操作。工具头采用食品接触级硅胶材质，柔韧耐用，不易划伤锅具；手柄握持舒适，带挂孔设计，方便收纳。套装款式统一，适合家庭厨房、公寓和民宿使用。"
    },
    "images": [
      "/images/catalog/kitchen-tool-set/01.webp",
      "/images/catalog/kitchen-tool-set/02.webp",
      "/images/catalog/kitchen-tool-set/03.webp"
    ]
  },
  {
    "slug": "stainless-steel-cutlery-set",
    "code": "HW-046",
    "category": "kitchen",
    "name": {
      "en": "Stainless Steel Cutlery Set",
      "zh": "不锈钢餐具套装"
    },
    "summary": {
      "en": "Dinner knife, fork, soup spoon and teaspoon with smoothly polished edges.",
      "zh": "含西餐刀、餐叉、汤勺与茶勺的不锈钢餐具套装。"
    },
    "description": {
      "en": "Modern stainless steel cutlery set includes dinner knife, fork, soup spoon and teaspoon, suitable for family meals, restaurant table settings, hotels and homestays. Made of stainless steel with a refined surface and smoothly polished edges, the cutlery is comfortable to hold and easy to clean. The minimalist and versatile design matches various dinnerware and table styles.",
      "zh": "现代不锈钢刀叉勺餐具套装，包含西餐刀、餐叉、汤勺和茶勺，适合家庭用餐、餐厅摆台、酒店及民宿使用。整体采用不锈钢材质，表面细腻，边缘抛光圆润，握持顺手，清洗方便。款式简约百搭，可搭配多种餐盘与桌面风格。"
    },
    "images": [
      "/images/catalog/stainless-steel-cutlery-set/01.webp",
      "/images/catalog/stainless-steel-cutlery-set/02.webp",
      "/images/catalog/stainless-steel-cutlery-set/03.webp"
    ]
  }
];
