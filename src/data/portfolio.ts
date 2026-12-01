import type {
  Affiliation,
  Hobby,
  MutualLink,
  SectionNavigationItem,
  SocialLink,
  Work,
} from "../types/portfolio";

export const works: Work[] = [
  {
    slug: "portfolio",
    featured: true,
    href: "https://kuraryu.jp",
    title: "Portfolio",
    image: "/images/portfolio.png",
    imageWidth: 1696,
    imageHeight: 1230,
    imageWidths: [480, 960, 1600],
    description: "自己紹介用に作ったポートフォリオサイト。",
    detailCopy: "デザインから実装まで自分で手がけた自己紹介サイト。",
    type: "Web design / Development",
    year: "2024",
    focus: "50% 44%",
  },
  {
    slug: "happa",
    featured: true,
    href: "https://kuraryu.jp/Happa",
    title: "Happa",
    image: "/images/Happalogo.png",
    imageWidth: 2816,
    imageHeight: 1536,
    imageWidths: [480, 960, 1600, 2048],
    description:
      "友達との飲み会や合宿で、聞けなかったことを匿名で聞ける質問Webゲーム。",
    detailCopy: "飲み会や合宿で、普段聞きにくいことを匿名で投げ合える質問Webゲーム。",
    type: "Web game / Full stack",
    year: "2024",
    focus: "50% 50%",
  },
  {
    slug: "long-long-url",
    featured: true,
    href: "https://kuraryu.jp/long-long-url",
    title: "long-long-url",
    image: "/images/longurl.png",
    imageWidth: 1731,
    imageHeight: 909,
    imageWidths: [480, 960, 1600],
    description:
      "URLを意味もなく長くするジョークWebアプリ。",
    detailCopy: "短縮URLの逆で、URLを意味もなく引き伸ばすWebアプリ。",
    type: "Web app",
    year: "2024",
    focus: "50% 50%",
  },
  {
    slug: "iniad-quest",
    featured: true,
    href: "https://kuraryu.jp/iniad-quest/",
    title: "INIAD Quest",
    image: "/images/INIAD-Quest.jpg",
    imageWidth: 1731,
    imageHeight: 909,
    imageWidths: [480, 960, 1600],
    description:
      "学内からアクセスできる情報をもとに模擬問題を作成した、INIAD生向けの学習支援サイト。",
    detailCopy: "試験対策の模擬問題など、学内情報をもとにオリジナル問題を作成したINIAD生向け学習支援サイト。",
    type: "Learning support",
    year: "2025",
    focus: "50% 48%",
  },
  {
    slug: "prizgram",
    featured: true,
    href: "https://prizgram.kuraryu.jp/",
    title: "Prizgram",
    image: "/images/prizgram.png",
    imageWidth: 1731,
    imageHeight: 909,
    imageWidths: [480, 960, 1600],
    description:
      "学内ハッカソンで最優秀賞を受賞した、AIエージェント活用の就活支援Webアプリ。",
    detailCopy: "選考の記録をもとにサポートする、学内ハッカソン最優秀賞の就活支援Webアプリ。",
    type: "Web app / AI agent",
    year: "2026",
    focus: "50% 50%",
  },
];

export const hobbies: Hobby[] = [
  {
    image: "/images/ueda.webp",
    imageWidth: 2048,
    imageHeight: 1536,
    imageWidths: [480, 960, 1600],
    title: "Photography",
    label: "PHOTOGRAPHY",
    text: "写真を撮るのが好き。次に狙っているカメラは1DX。",
  },
  {
    image: "/images/pc.webp",
    imageWidth: 4096,
    imageHeight: 3072,
    imageWidths: [480, 960, 1600, 2048],
    title: "Computers",
    label: "PC",
    text: "自作PCはArch Linux。MacBookとVivoBookも用途ごとに使い分けている。",
  },
  {
    image: "/images/euphonium.webp",
    imageWidth: 1532,
    imageHeight: 1008,
    imageWidths: [480, 960],
    title: "Euphonium",
    label: "EUPHONIUM",
    text: "大学の吹奏楽サークルでユーフォニアムを吹いている。",
  },
  {
    image: "/images/karaoke.webp",
    imageWidth: 2048,
    imageHeight: 1536,
    imageWidths: [480, 960, 1600, 2048],
    title: "Music",
    label: "KARAOKE",
    text: "歌うことも、オルタナティブを聴くことも好き。時速36kmをよく聴く。",
  },
];

export const affiliations: Affiliation[] = [
  {
    id: "tekunotes",
    href: "https://tekunotes.com",
    title: "TEKUNOTES",
    image: "/images/tekunotes.webp",
    imageWidth: 5000,
    imageHeight: 2831,
    imageWidths: [128, 256, 480],
    description: "使ったガジェットのレビューを書くメディア。",
  },
  {
    id: "tgr",
    href: "https://tgrgroup.jp",
    title: "TGR",
    image: "/images/tgr-color.min.svg",
    imageWidth: 1024,
    imageHeight: 1024,
    imageWidths: [],
    description: "学生同士で制作・技術交流するコミュニティ。",
  },
  {
    id: "geeken",
    href: "https://geeken-iniad.org/",
    title: "GeeKen",
    image: "/images/geeken.png",
    imageWidth: 200,
    imageHeight: 200,
    imageWidths: [128, 200],
    description: "大学で所属している技術系サークル。",
  },
];

/**
 * 相互リンクの追加先。
 *
 * - 特定コミュニティの衛星:
 *   orbit: { type: "affiliation", id: "<affiliations内のid>" }
 * - どこにも属さず、コミュニティ全体の外周を回る衛星:
 *   orbit: { type: "system" }
 *
 * 本番の相互リンクでは実在するURLと本人の画像を使い、`external` は省略する。
 * `independent-demo` は所属なし表示を確認するためのデモなので、本番データ追加時に
 * 置き換えるか、不要なら項目ごと削除する。詳しくは README.md を参照。
 */
export const mutualLinks: MutualLink[] = [
  {
    id: "yuki-matsuda",
    orbit: { type: "affiliation", id: "geeken" },
    href: "https://me.tenelol.dev/",
    title: "Yuki Matsuda",
    relationship: "Engineer",
    image: "/images/yuki-matsuda-orbit.jpg",
    imageWidth: 180,
    imageHeight: 180,
    imageWidths: [],
  },
  /*
  {
    id: "independent-demo",
    orbit: { type: "system" },
    href: "#links",
    external: false,
    title: "Demo Friend",
    relationship: "INDEPENDENT / DEMO",
    image: "/images/gf.webp",
    imageWidth: 1366,
    imageHeight: 2048,
    imageWidths: [128, 256],
    ariaLabel: "所属なし相互リンクの表示デモ",
  },
  */
];

export const socialLinks: SocialLink[] = [
  {
    href: "https://x.com/tsutsumin_dev",
    title: "X",
    handle: "@tsutsumin_dev",
    image: "/images/x.svg",
    imageWidth: 24,
    imageHeight: 24,
    imageWidths: [],
  },
  {
    href: "https://github.com/kuraryu405",
    title: "GitHub",
    handle: "kuraryu405",
    image: "/images/github.svg",
    imageWidth: 24,
    imageHeight: 24,
    imageWidths: [],
  },
  {
    href: "https://qiita.com/kuraryu405",
    title: "Qiita",
    handle: "kuraryu405",
    image: "/images/qiita-icon.png",
    imageWidth: 300,
    imageHeight: 300,
    imageWidths: [48, 96, 192],
  },
];

export const sections: SectionNavigationItem[] = [
  ["intro", "INTRO"],
  ["profile", "PROFILE"],
  ["works", "WORKS"],
  ["project", "PROJECT"],
  ["about", "ABOUT"],
  ["affiliations", "COMMUNITY"],
  ["links", "LINKS"],
];
