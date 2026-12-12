/**
 * ТӨВЛӨРСӨН ДУРСАМЖИЙН ТОХИРГОО
 * ---------------------------------------------------------------------------
 * Доорх жишээ текст, зураг, бичлэг, дуу хоолойны бичлэг, огноо, тайлбаруудыг
 * өөрийн гэр бүлийн жинхэнэ дурсамжаар солих боломжтой.
 *
 * `public/media/...` хавтаст байрлуулсан файлуудыг `/media/photos/zurag.jpg`
 * байдлаар холбож болно, эсвэл дээд цэсний "Өөрчлөх" товчоор шууд оруулна уу.
 */

export type GalleryCollectionId =
  | '01-beginning'
  | '02-little-moments'
  | '03-family'
  | '04-adventures'
  | '05-unforgettable';

export type PhotoFrameStyle = 'editorial' | 'film' | 'polaroid' | 'archival';

export interface PhotoMemory {
  id: string;
  collectionId: GalleryCollectionId;
  title: string;
  caption: string;
  date: string;
  location?: string;
  imageUrl?: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  frameStyle: PhotoFrameStyle;
  plateNumber: string;
}

export interface PolaroidMemory {
  id: string;
  title: string;
  date: string;
  imageUrl?: string;
  handwrittenNote: string;
  rotation: number;
}

export interface VideoMemory {
  id: string;
  title: string;
  date: string;
  duration: string;
  caption: string;
  videoUrl?: string;
  posterUrl?: string;
  category: string;
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  caption: string;
  story: string;
  imageUrl?: string;
  videoUrl?: string;
  plateNumber: string;
}

export interface LoveCard {
  id: string;
  index: string;
  title: string;
  shortPrompt: string;
  personalMessage: string;
}

export interface MemoryBoxItem {
  id: string;
  label: string;
  year: string;
  type: 'photo' | 'letter' | 'video';
  title: string;
  story: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface AlbumSpread {
  id: string;
  pageNumberLeft: string;
  pageNumberRight: string;
  chapterTitle: string;
  leftPhotoUrl?: string;
  leftCaption: string;
  leftDate: string;
  rightPhotoUrl?: string;
  rightCaption: string;
  rightDate: string;
  marginNote: string;
}

export interface VoiceRecording {
  id: string;
  speaker: string;
  relationship: string;
  title: string;
  date: string;
  durationLabel: string;
  transcriptSnippet: string;
  audioUrl?: string;
}

export interface GiftConfiguration {
  momName: string;
  fromName: string;
  birthdayDate: string;
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    ctaText: string;
    backgroundPhotoUrl: string;
    ambientAudioUrl?: string;
  };
  letter: {
    envelopePrompt: string;
    headline: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    postscript: string;
  };
  collections: {
    id: GalleryCollectionId;
    number: string;
    title: string;
    subtitle: string;
  }[];
  photos: PhotoMemory[];
  polaroids: PolaroidMemory[];
  videos: VideoMemory[];
  timelineHeadline: string;
  timelineSubheadline: string;
  timeline: TimelineEntry[];
  loveCards: LoveCard[];
  memoryBox: {
    headline: string;
    description: string;
    boxImageUrl: string;
    items: MemoryBoxItem[];
  };
  album: {
    headline: string;
    subtitle: string;
    spreads: AlbumSpread[];
  };
  voices: {
    headline: string;
    subtitle: string;
    recordings: VoiceRecording[];
  };
  finalSurprise: {
    bloomImageUrl: string;
    familyPhotoUrl?: string;
    leadQuote: string;
    birthdayLine: string;
    signature: string;
    oneMoreThingLabel: string;
    hiddenMessageTitle: string;
    hiddenMessageBody: string;
  };
}

export const HERO_STILL_LIFE = '/src/assets/images/hero_warm_still_life_1796995064045.jpg';
export const FILM_FLATLAY = '/src/assets/images/editorial_film_flatlay_1796995064517.jpg';
export const KEEPSAKE_BOX_IMAGE = '/src/assets/images/walnut_keepsake_box_1796995065446.jpg';
export const GARDENIA_BLOOM = '/src/assets/images/blooming_gardenia_light_1796995065403.jpg';

export const DEFAULT_MEMORIES_CONFIG: GiftConfiguration = {
  momName: 'Ээж',
  fromName: 'Хайртай үрээс нь',
  birthdayDate: 'Төрсөн өдрийн дурсамжийн цомог',
  hero: {
    kicker: 'Хамгийн эрхэм хүндээ',
    headline: 'Миний ертөнцийг бүтээсэн эрхэм эмэгтэйд.',
    subheadline: 'Төрсөн өдрийн мэнд хүргэе, Ээж ээ.',
    ctaText: 'Дурсамжуудаа нээх',
    backgroundPhotoUrl: '/assets/aistudio/7_0ceed67c.jpg',
    ambientAudioUrl: '',
  },
  letter: {
    envelopePrompt: 'Ээж тандаа бичсэн захидал.',
    headline: 'Хэлэхийг хүсдэг сая сая үг бий ч...',
    salutation: 'Хайрт Ээж ээ,',
    paragraphs: [
      'Он жилүүдийг эргэн харахад хамгийн тод үлдсэн дурсамжууд нь тэмдэглэлт баяр биш, харин өглөө бүр гал тогооноос үнэртдэг дулаахан цай, намайг түшиж байсан таны зөөлөн гар, ямар ч өрөөг амар амгалан болгодог таны минь инээмсэглэл байдаг юм билээ.',
      'Та надад хатуурхахгүйгээр тэвчээрийг, ширүүдэхгүйгээр хатуужлыг, хариу нэхэхгүйгээр хайрлах сэтгэлийг өөрийн амьдралаар зааж өгсөн. Амьдралд эргэлзээ төрөх бүрд таны дуу хоолой намайг өөрт минь буцааж авчирдаг луужин байсаар ирсэн.',
      'Энэхүү жижигхэн цахим цомогт бидний түүхийн өчүүхэн хэсэг—цаг хугацаа бүдгэрүүлэх ёсгүй гэрэл зураг, дуу хоолой, нандин хором бүр хадгалагдсан. Хайрт ээждээ төрсөн өдрийн хамгийн халуун мэндийг хүргэе! ❤️',
    ],
    closing: 'Өнөөдөр ч, ирэх бүх он жилүүдэд ч,',
    signature: 'Хязгааргүй талархал, хайраар үр нь',
    postscript: 'Жич: Та дээд цэсний "Өөрчлөх" хэсгийг ашиглан гэрэл зураг, бичлэг, дуу хоолой болон энэхүү захидлыг хүссэнээрээ шинэчилж болно.',
  },
  collections: [
    {
      id: '01-beginning',
      number: '01',
      title: 'Эхлэл',
      subtitle: 'Анхны өглөөнүүд, балчир насны алхмууд, гэр бүлийн дулаан суурь.',
    },
    {
      id: '02-little-moments',
      number: '02',
      title: 'Жижигхэн нандин мөчүүд',
      subtitle: 'Гал тогооны ширээний ардах инээд хөөр, эгэл жирийн дулаан үдшүүд.',
    },
    {
      id: '03-family',
      number: '03',
      title: 'Гэр бүл',
      subtitle: 'Баярын ширээ, цугларсан үеийнхэн, таны үргэлж дулаан байлгадаг голомт.',
    },
    {
      id: '04-adventures',
      number: '04',
      title: 'Хамтын аялалууд',
      subtitle: 'Урт зам, шинэ газар нутаг, мөр зэрэгцэн нээсэн ертөнц.',
    },
    {
      id: '05-unforgettable',
      number: '05',
      title: 'Хэзээ ч мартахгүй мөчүүд',
      subtitle: 'Сэтгэлд үүрд сийлэгдэн үлдсэн харц, бахархал, онцгой өдрүүд.',
    },
  ],
  photos: [
    {
      id: 'photo-1',
      collectionId: '01-beginning',
      title: 'Цэцэгсийн дунд гэрэлтсэн инээмсэглэл',
      caption: 'Цэцгэн дунд зогсох таны минь эрхэмсэг төрх.',
      date: 'Онцгой мөч',
      imageUrl: '/assets/aistudio/9_e1dbfde7.jpg',
      aspectRatio: 'portrait',
      frameStyle: 'editorial',
      plateNumber: 'Хавтас 01',
    },
    {
      id: 'photo-2',
      collectionId: '01-beginning',
      title: 'Нуурын эрэг дээрх халуун дулаан дурсамж',
      caption: 'Хөвсгөлийн эрэг дээрх анхны дурсамжит аялал.',
      date: 'Балчир нас',
      imageUrl: '/assets/aistudio/6_febb6c4a.jpg',
      aspectRatio: 'landscape',
      frameStyle: 'polaroid',
      plateNumber: 'Хавтас 02',
    },
    {
      id: 'photo-3',
      collectionId: '03-family',
      title: 'Шинэ жилийн үлгэрийн үдэш',
      caption: 'Гацуур модны дэргэдэх баярын мөч.',
      date: 'Өвлийн баяр',
      imageUrl: '/assets/aistudio/12_dd8f9813.jpg',
      aspectRatio: 'landscape',
      frameStyle: 'film',
      plateNumber: 'Хавтас 03',
    },
    {
      id: 'photo-4',
      collectionId: '02-little-moments',
      title: 'Ажлын талбар дахь бахархал',
      caption: 'Өөрийн ур ухаан, сэтгэлээ шингээн бүтээдэг ажил.',
      date: 'Өдөр тутмын бахархал',
      imageUrl: '/assets/aistudio/3_3c2c9e56.jpg',
      aspectRatio: 'portrait',
      frameStyle: 'editorial',
      plateNumber: 'Хавтас 04',
    },
    {
      id: 'photo-5',
      collectionId: '02-little-moments',
      title: 'Ойн цоорхойд инээмсэглэсэн өдөр',
      caption: 'Нартай дулаан өдөр ойн дунд авахуулсан зураг.',
      date: 'Зуны өдөр',
      imageUrl: '/assets/aistudio/1_0e6c7f04.jpg',
      aspectRatio: 'portrait',
      frameStyle: 'polaroid',
      plateNumber: 'Хавтас 05',
    },
    {
      id: 'photo-6',
      collectionId: '05-unforgettable',
      title: 'Лааны гэрэлд дүүрсэн инээд',
      caption: 'Баярын ширээний ардах хамгийн жаргалтай агшин.',
      date: 'Баярын үдэш',
      imageUrl: '/assets/aistudio/2_9b7cf3ef.jpg',
      aspectRatio: 'landscape',
      frameStyle: 'film',
      plateNumber: 'Хавтас 06',
    },
    {
      id: 'photo-7',
      collectionId: '02-little-moments',
      title: 'Дөрвөн өөр төрх, нэг л хайр',
      caption: 'Хамтдаа хөгжилдсөн гэрэл зургийн агшин.',
      date: 'Баярын дурсамж',
      imageUrl: '/assets/aistudio/4_a6e64692.jpg',
      aspectRatio: 'square',
      frameStyle: 'polaroid',
      plateNumber: 'Хавтас 07',
    },
    {
      id: 'photo-8',
      collectionId: '03-family',
      title: 'Гэр бүлийн тавуулаа',
      caption: 'Бидний хамгийн нандин гэр бүлийн хөрөг.',
      date: 'Гэр бүлийн архив',
      imageUrl: '/assets/aistudio/7_0ceed67c.jpg',
      aspectRatio: 'landscape',
      frameStyle: 'editorial',
      plateNumber: 'Хавтас 08',
    },
    {
      id: 'photo-9',
      collectionId: '04-adventures',
      title: 'Тал нутгийн үдшийн туяа',
      caption: 'Нар жаргах тэнгэрийн доорх халуун дулаан тэврэлт.',
      date: 'Зуны аялал',
      imageUrl: '/assets/aistudio/10_3163c523.jpg',
      aspectRatio: 'portrait',
      frameStyle: 'editorial',
      plateNumber: 'Хавтас 09',
    },
    {
      id: 'photo-10',
      collectionId: '04-adventures',
      title: 'Аяллын өмнөх дурсгал',
      caption: 'Шинэ замд гарахын өмнө хамтдаа авхуулсан зураг.',
      date: 'Хамтын аялал',
      imageUrl: '/assets/aistudio/5_b0fbb560.jpg',
      aspectRatio: 'square',
      frameStyle: 'polaroid',
      plateNumber: 'Хавтас 10',
    },
    {
      id: 'photo-11',
      collectionId: '03-family',
      title: 'Номын дэлгүүрийн хамтын мөч',
      caption: 'Ээжтэйгээ хамт өнгөрүүлсэн намуухан үдээс хойш.',
      date: 'Хамтдаа',
      imageUrl: '/assets/aistudio/11_4d70ed74.jpg',
      aspectRatio: 'landscape',
      frameStyle: 'film',
      plateNumber: 'Хавтас 11',
    },
    {
      id: 'photo-12',
      collectionId: '05-unforgettable',
      title: 'Хөгжилтэй энхрийлэл',
      caption: 'Гэрийн гадаах хамгийн хөгжилтэй, хайр дүүрэн мөч.',
      date: 'Зуны орой',
      imageUrl: '/assets/aistudio/13_fbf6e5b2.jpg',
      aspectRatio: 'portrait',
      frameStyle: 'polaroid',
      plateNumber: 'Хавтас 12',
    },
    {
      id: 'photo-13',
      collectionId: '05-unforgettable',
      title: 'Хүндэтгэлийн үдшийн хөрөг',
      caption: 'Гоёмсог үдшийн хамтын зураг.',
      date: 'Тэмдэглэлт өдөр',
      imageUrl: '/assets/aistudio/8_cd91eb52.jpg',
      aspectRatio: 'portrait',
      frameStyle: 'editorial',
      plateNumber: 'Хавтас 13',
    },
    {
      id: 'photo-14',
      collectionId: '04-adventures',
      title: 'Гэрийн довжоон дээрх амар амгалан',
      caption: 'Алтан нарны туяанд нум сумаа барьсан дулаан үдэш.',
      date: 'Зуслан',
      imageUrl: '/assets/aistudio/14_97d16fc2.jpg',
      aspectRatio: 'landscape',
      frameStyle: 'film',
      plateNumber: 'Хавтас 14',
    },
  ],
  polaroids: [
    {
      id: 'pol-1',
      title: 'Гал тогооны инээд',
      date: '2004 оны хавар',
      imageUrl: '',
      handwrittenNote: 'Ширээ дүүрэн гурил цацаж бужигнуулсан ч та хамгийн чангаар инээдэг байж билээ.',
      rotation: -4,
    },
    {
      id: 'pol-2',
      title: 'Алтан үдэш',
      date: '2010 оны зун',
      imageUrl: HERO_STILL_LIFE,
      handwrittenNote: 'Одоо ч цагаан хөшигний цаанаас үдшийн нар тусахад шууд л та минь бодогддог.',
      rotation: 3,
    },
    {
      id: 'pol-3',
      title: 'Хадгалсан дурсгалууд',
      date: '2016 оны намар',
      imageUrl: FILM_FLATLAY,
      handwrittenNote: 'Та миний бичсэн жижигхэн зурвас, зураг бүрийг музейн үзмэр шиг нандигнан хадгалсан байдаг.',
      rotation: -2,
    },
    {
      id: 'pol-4',
      title: 'Намуухан баяр',
      date: '2023 оны өвөл',
      imageUrl: '',
      handwrittenNote: 'Амьдрал хичнээн завгүй болсон ч таны тэврэлт цаг хугацааг дахин удаашруулж чаддаг.',
      rotation: 4,
    },
  ],
  videos: [
    {
      id: 'vid-1',
      title: 'Өглөөний кофе ба гэр бүлийн яриа',
      date: 'Гэрийн архив',
      duration: '01:42',
      caption: 'Гэр бүлийн бичлэг эсвэл төрсөн өдрийн мэндчилгээний MP4 файлаа оруулж амьд дурсамж бүтээгээрэй.',
      videoUrl: '',
      posterUrl: HERO_STILL_LIFE,
      category: 'Өдөр тутмын мөч',
    },
    {
      id: 'vid-2',
      title: 'Зуны аяллын дурсамж бичлэг',
      date: 'Хамтын аялал',
      duration: '02:18',
      caption: 'Машины цонхоор өнгөрөх байгаль, инээд хөөрөөр дүүрэн дахин дахин үзэх бичлэгүүд.',
      videoUrl: '',
      posterUrl: FILM_FLATLAY,
      category: 'Аялал',
    },
    {
      id: 'vid-3',
      title: 'Чин сэтгэлийн видео мэндчилгээ',
      date: 'Өнөөдөрт зориулав',
      duration: '01:15',
      caption: 'Өөрийн болон гэр бүлийнхнийхээ богино видео мэндчилгээг "Өөрчлөх" хэсгээр энд байрлуулаарай.',
      videoUrl: '',
      posterUrl: GARDENIA_BLOOM,
      category: 'Хувийн мэндчилгээ',
    },
  ],
  timelineHeadline: 'Та минь байсан учраас бүлэг бүр нь ийм үзэсгэлэнтэй байлаа.',
  timelineSubheadline: 'Биднийг өнөөдрийг хүртэл хөтөлсөн улирлуудаар аажуухан аялаарай.',
  timeline: [
    {
      id: 'tl-1',
      year: 'I бүлэг · Балчир нас',
      title: 'Хүүхэд насны эелдэг бат бөх суурь',
      caption: 'Хонгилд сонсогдох таны хөлийн чимээ хамгийн аюулгүй мэдрэмж байсан үе.',
      story: 'Дулаахан гэр бүтээхэд хичнээн их хичээл зүтгэл ордогийг ойлгохоос өмнө та бүхнийг ямар ч төвөггүй мэт харагдуулдаг байлаа. Үлгэр бүр, эдгээсэн шалбархай бүр, тэвчээртэй хариулт бүр өнөөдрийн намайг босгосон.',
      imageUrl: FILM_FLATLAY,
      plateNumber: 'Зураг 01',
    },
    {
      id: 'tl-2',
      year: 'II бүлэг · Өсөж том болох үе',
      title: 'Таныг харж зоригтой байхыг суралцсан нь',
      caption: 'Та бусдын ачааг үүрч явахдаа хэзээ ч алга ташилт нэхэж байгаагүй.',
      story: 'Өсөж том болох тусам би таны чимээгүй золиосыг ойлгож эхэлсэн—бүгдийг гэртээ эсэн мэнд иртэл хүлээж суух, өөрөө ядарсан ч бидний мөрөөдлийг дэмжих, бид өөрсдөдөө итгэхээс өмнө та бидэнд итгэдэг байсныг.',
      imageUrl: '',
      plateNumber: 'Зураг 02',
    },
    {
      id: 'tl-3',
      year: 'III бүлэг · Бие даан амьдралд хөл тавих нь',
      title: 'Үргэлж ганц дуудлагын зайд',
      caption: 'Орон зай хол ч таны дуу хоолойн дулаан хэзээ ч дундарч байгаагүй.',
      story: 'Хол зайд байсан ч "Хоолоо идсэн үү?" эсвэл "Хүрээд хэлээрэй" гэх таны үг яг л дэргэд тань ширээний ард сууж байгаа мэт амар амгаланг өгдөг.',
      imageUrl: HERO_STILL_LIFE,
      plateNumber: 'Зураг 03',
    },
    {
      id: 'tl-4',
      year: 'IV бүлэг · Өнөөдөр ба үүрд',
      title: 'Гэр бүлийн минь зүрх болсон ээжийгээ тэмдэглэе',
      caption: 'Бидний амьдралын сайн сайхан бүхэн таны мөрийг тээж явдаг.',
      story: 'Өнөөдөр бид зөвхөн нэгэн оныг биш, харин таны оршихуйгаараа зөөллөж, түшиж, гэрэлтүүлсэн бүх амьдралыг баярлан тэмдэглэж байна.',
      imageUrl: GARDENIA_BLOOM,
      plateNumber: 'Зураг 04',
    },
  ],
  loveCards: [
    {
      id: 'love-1',
      index: '01',
      title: 'Таны болзолгүй хайр',
      shortPrompt: 'Дарж уншина уу',
      personalMessage: 'Та хайраа хэзээ ч төгс байх эсэхээс шалтгаалж байгаагүй. Хамгийн их бахархсан мөчид ч, хамгийн том алдаа гаргасан үед ч таны дулаан сэтгэл ганц хором ч ганхаагүй.',
    },
    {
      id: 'love-2',
      index: '02',
      title: 'Таны хязгааргүй тэвчээр',
      shortPrompt: 'Дарж уншина уу',
      personalMessage: 'Та нэг түүхийг хоёр дахин сонсож, нэг зүйлийг арван удаа зөөлнөөр тайлбарлаж, надад өөрийнхөөрөө өсөж хөгжих орон зайг үргэлж өгдөг байсан.',
    },
    {
      id: 'love-3',
      index: '03',
      title: 'Таны чимээгүй хүч чадал',
      shortPrompt: 'Дарж уншина уу',
      personalMessage: 'Шуурга дэгдэхэд биднийг айлгахгүйн тулд та өөрөө тайван байж чаддаг. Таны тэсвэр хатуужил надад жинхэнэ эр зориг гэж юу болохыг ойлгуулсан.',
    },
    {
      id: 'love-4',
      index: '04',
      title: 'Таны төрөлхийн энэрэнгүй сэтгэл',
      shortPrompt: 'Дарж уншина уу',
      personalMessage: 'Та олон хүний дунд чимээгүй суугаа нэгнийг анзаарч, хүн бүрийн дуртай цайг санаж, ямар ч хариу горьдолгүйгээр өгч чаддаг.',
    },
    {
      id: 'love-5',
      index: '05',
      title: 'Хэзээ ч дурсаагүй золиос бүхэн тань',
      shortPrompt: 'Дарж уншина уу',
      personalMessage: 'Миний энгийн мэт хүлээж авдаг байсан олон тав тух таны өөрийн хүслээ хойш тавьсны үр дүн байсан гэдгийг би мэднэ.',
    },
    {
      id: 'love-6',
      index: '06',
      title: 'Гэртээ ирэх дулаан мэдрэмж',
      shortPrompt: 'Дарж уншина уу',
      personalMessage: 'Гэр гэдэг хэзээ ч газрын зураг дээрх хаяг байгаагүй—харин хаалга нээхэд инээмсэглэн угтах таны минь оршихуй үргэлж миний гэр байсан.',
    },
  ],
  memoryBox: {
    headline: 'Дурсамжийн эрдэнийн хайрцаг',
    description: 'Зарим нандин дурсамж хушган модон хайрцаг дотор хадгалагдах ёстой. Тагийг нь нээж, доторх түүхүүдийг сөхөн үзээрэй.',
    boxImageUrl: KEEPSAKE_BOX_IMAGE,
    items: [
      {
        id: 'box-1',
        label: 'Дурсгал 01',
        year: 'Хатаасан цэцэг',
        type: 'letter',
        title: 'Бороотой өдөрт зориулж хадгалсан зурвас',
        story: 'Том шалгалт, чухал өдрийн өмнө миний хүрэмний халаасанд нууцаар урмын үгтэй зурвас хийснийг та санаж байна уу? Тэр бичиг ямар их зориг өгснийг би одоо ч мартдаггүй.',
      },
      {
        id: 'box-2',
        label: 'Дурсгал 02',
        year: 'Хуучны хальс',
        type: 'photo',
        title: 'Хальсны зураг ба ар талын бичээс',
        story: 'Зураг бүрийн ард он сар, нэрийг нь нямбайлан бичдэг таны зуршил жирийн үдшүүдийг гэр бүлийн түүх болгон хувиргасан.',
        imageUrl: FILM_FLATLAY,
      },
      {
        id: 'box-3',
        label: 'Дурсгал 03',
        year: 'Шаазан ба нар',
        type: 'photo',
        title: 'Үдшийн цайны уламжлал',
        story: 'Завгүй өдрийн дундуур арван хором суугаад халуун цай уух нь сэтгэлийг тайвшруулдаг гэдгийг та надад сургасан.',
        imageUrl: HERO_STILL_LIFE,
      },
      {
        id: 'box-4',
        label: 'Дурсгал 04',
        year: 'Амьд агшин',
        type: 'video',
        title: 'Хадгалсан гэр бүлийн бичлэг',
        story: '"Өөрчлөх" хэсгээр энэхүү хайрцагт гэр бүлийн дурсгалт богино бичлэгээ хавсаргах боломжтой.',
        imageUrl: GARDENIA_BLOOM,
      },
    ],
  },
  album: {
    headline: 'Даавуун хавтастай зургийн цомог',
    subtitle: 'Хосолсон бүлгүүдийг шимтэн харахын тулд хуудсыг эргүүлээрэй.',
    spreads: [
      {
        id: 'spread-1',
        pageNumberLeft: 'Хуудас 01',
        pageNumberRight: 'Хуудас 02',
        chapterTitle: 'I. Намуухан эхлэл',
        leftPhotoUrl: FILM_FLATLAY,
        leftCaption: 'Хадгалсан хальсны зургууд болон ирмэг дээрх бичээс.',
        leftDate: 'Архив хавтас А',
        rightPhotoUrl: '',
        rightCaption: 'Ээжийнхээ залуу насны эсвэл хамгийн эртний хамтын дурсгалт зургийг энд оруулаарай.',
        rightDate: 'Архив хавтас Б',
        marginNote: 'Гэр бүлийн сайхан түүх бүр дурангийн ард зогссон ээжийн эелдэг сэтгэлээс эхэлдэг.',
      },
      {
        id: 'spread-2',
        pageNumberLeft: 'Хуудас 03',
        pageNumberRight: 'Хуудас 04',
        chapterTitle: 'II. Нарны туяа ба гал тогооны ширээ',
        leftPhotoUrl: HERO_STILL_LIFE,
        leftCaption: 'Даавуун бүтээлэг дээр тусах үдшийн нар ба халуун цай.',
        leftDate: 'Архив хавтас В',
        rightPhotoUrl: '',
        rightCaption: 'Гэр бүлийн оройн зоог, амралтын өглөө эсвэл хамтын алхалтын дуртай зургаа нэмээрэй.',
        rightDate: 'Архив хавтас Г',
        marginNote: 'Ямар ч жоргүй хийдэг таны хоолны амтыг юу ч гүйцэж байгаагүй.',
      },
      {
        id: 'spread-3',
        pageNumberLeft: 'Хуудас 05',
        pageNumberRight: 'Хуудас 06',
        chapterTitle: 'III. Бүрэн цэцэглэлт',
        leftPhotoUrl: GARDENIA_BLOOM,
        leftCaption: 'Өглөөний алтан наранд дэлгэрсэн гардения цэцэг—тэвчээртэй, анхилуун, мөнх.',
        leftDate: 'Архив хавтас Д',
        rightPhotoUrl: '',
        rightCaption: 'Одоогийн инээмсэглэж буй сайхан хөргийг нь энд оруулаарай.',
        rightDate: 'Архив хавтас Е',
        marginNote: 'Он жилүүд улирах тусам таны минь дулаан илч улам гүнзгийрдэг.',
      },
    ],
  },
  voices: {
    headline: 'Хайртай хүмүүсийн дуу хоолой',
    subtitle: 'Танд хамгийн их хайртай хүмүүсийн мэндчилгээг тоглуулж сонсоорой.',
    recordings: [
      {
        id: 'voice-1',
        speaker: 'Үр хүүхдээс нь',
        relationship: 'Төрсөн өдрийн бичлэг',
        title: 'Бүх зүйлд баярлалаа, Ээж ээ',
        date: 'Төрсөн өдөрт зориулав',
        durationLabel: '00:48',
        transcriptSnippet: '«Төрсөн өдрийн мэнд хүргэе, Ээж ээ. Та өөрийгөө хэчнээн их хайрлуулж, дурсагддаг болохыг үргэлж мэдэрч байгаасай гэж энэ бүхнийг бэлдлээ.»',
        audioUrl: '',
      },
      {
        id: 'voice-2',
        speaker: 'Гэр бүлийнхний дуу хоолой',
        relationship: 'Хамтын мэндчилгээ',
        title: 'Ширээний ардах ерөөлийн үгс',
        date: 'Гэр бүлийн архив',
        durationLabel: '01:12',
        transcriptSnippet: '«Ах дүү, аав, ач зээ нарын дуу хоолойны бичлэгийг энд оруулснаар ээж маань хүссэн үедээ сонсох боломжтой.»',
        audioUrl: '',
      },
      {
        id: 'voice-3',
        speaker: 'Намуухан дурсамж',
        relationship: 'Үдшийн зурвас',
        title: 'Лаагаа үлээхийн өмнө',
        date: 'Өнөөдөр',
        durationLabel: '00:36',
        transcriptSnippet: '«Энэ жил танд насан туршдаа бидэнд өгсөн бүх амар амгалан, баяр баясгалан, энэрэл хайрыг эргүүлэн авчрах болтугай.»',
        audioUrl: '',
      },
    ],
  },
  finalSurprise: {
    bloomImageUrl: GARDENIA_BLOOM,
    familyPhotoUrl: '/assets/aistudio/7_0ceed67c.jpg',
    leadQuote: 'Хэрэв дахин сонгох боломж олдвол, би амьдрал бүрдээ ээжээрээ ганцхан таныгаа л сонгох байсан.',
    birthdayLine: 'Төрсөн өдрийн мэнд хүргэе, Ээж ээ. Бүх зүйлд баярлалаа.',
    signature: 'Үүрд хайртай, бүх сэтгэлээрээ',
    oneMoreThingLabel: 'Бас нэг зүйл...',
    hiddenMessageTitle: 'Энэ жилийн эцсийн амлалт',
    hiddenMessageBody:
      'Дэлхий хичнээн завгүй эргэлдсэн ч би таныгаа дахин дахин зорьж суугаад яриаг тань сонсох, тантай хамт илүү олон гэрэл зураг авахуулах, мөн таныгаа хэчнээн гайхамшигтай хүн болохыг боломж гарвал бүрд сануулж байхыг амлаж байна. Төрсөн өдрийн мэнд хүргэе, Ээж ээ.',
  },
};
