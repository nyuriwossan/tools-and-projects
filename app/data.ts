/**
 * ツール一覧データ
 *
 * 掲載は手動登録のみです（GitHubのリポジトリを自動で拾う仕組みはありません）。
 * 公開を確認したツールだけを1件ずつ追加してください。
 * 件数表示やカテゴリ目次は、この配列から自動で計算されます。
 */

export type Tool = {
  /** カードの見出し（正式名称） */
  title: string;
  /** 正式名称の別表記など。カード見出しの下に小さく表示（任意） */
  alias?: string;
  /** 何ができるかを1〜2文で */
  description: string;
  /** 公開URL（GitHub Pages） */
  href: string;
  /** カード上部の英字ラベル */
  label: string;
  /** サムネイル上に重ねる短い用途ラベル（日本語12〜20字目安） */
  purpose?: string;
  /** 操作画面のサムネイル（16:10・960×600のWebP推奨）。未登録なら代替表示になる */
  thumbnail?: ToolThumbnail;
};

export type ToolThumbnail = {
  /** public/ からのパス（例：/thumbnails/plot-workshop.webp） */
  src: `/${string}`;
  /** 画像に写っている操作画面の説明 */
  alt: string;
};

export type ToolGroup = {
  /** ページ内リンク用のID（英小文字・ハイフン） */
  id: string;
  /** カテゴリ見出し（英字） */
  title: string;
  /** 目次やスマートフォン表示で使う短い日本語名 */
  shortTitle: string;
  /** カテゴリの説明文 */
  subtitle: string;
  tools: Tool[];
};

export const educationTools: Tool[] = [
  {
    title: "中学校国語科 授業設計ガチャ",
    description:
      "学年・教材・気になることなど4つを選ぶと、国語の授業案が3つ出ます。指導案の言葉に整えて、コピーや印刷ができます。",
    href: "https://nyuriwossan.github.io/kokugo-lesson-design-gacha/",
    label: "国語・授業設計",
  },
  {
    title: "道徳授業のタネガチャ",
    description:
      "話の種類や考えたいことなど4つを選ぶと、道徳の授業案が3つ出ます。発問や予想される反応まで、指導案の言葉で受け取れます。",
    href: "https://nyuriwossan.github.io/doutoku-lesson-seed-gacha/",
    label: "道徳・授業設計",
  },
  {
    title: "先生のAI依頼文工房",
    description:
      "授業、通信、校務などの困りごとを選んで短い質問に答えると、ChatGPTやClaudeに貼れる依頼文ができます。",
    href: "https://nyuriwossan.github.io/teacher-ai-prompt-workshop/",
    label: "AI活用・校務",
  },
  {
    title: "視覚教材工房",
    description:
      "絵カード、スケジュール、手順書、チェックリストなど、見て分かる教材を作れます。",
    href: "https://nyuriwossan.github.io/visual-support-studio/",
    label: "視覚支援・教材づくり",
  },
  {
    title: "校内研究主題ガチャ",
    description:
      "年代・研究領域を選び、研究主題、仮説、手立て、検証方法や政策の出典を含む研究案を生成。項目ごとの固定・再抽選もできます。ChatGPTの共有ページで利用できます。",
    href: "https://chatgpt.com/s/t_6b34bdbc40d48191aac7baaeef590b1c",
    label: "校内研究・ChatGPT",
  },
];

export const creativeGroups: ToolGroup[] = [
  {
    id: "prompt",
    title: "Prompt / Workshop",
    shortTitle: "画像プロンプト",
    subtitle: "要素・背景・構図を言葉に組み立て、一枚の解像度を上げる。",
    tools: [
      {
        title: "AI画像生成ビルダー App",
        description:
          "キャラ・衣装・ポーズ・背景のタグを選び、作業台でひとつのプロンプトに。",
        href: "https://nyuriwossan.github.io/ai-image-builder/app/",
        label: "PROMPT BUILDER",
        purpose: "要素を選んでプロンプト作成",
        thumbnail: {
          src: "/thumbnails/ai-image-builder.webp",
          alt: "AI画像生成ビルダー Appの操作画面。年齢感や体格のタグを選ぶと、画面下部に英語のプロンプトが組み上がっている。",
        },
      },
      {
        title: "背景プロンプト工房",
        description:
          "場所・光・天候・視点を選び、背景用の英語プロンプトを作成。",
        href: "https://nyuriwossan.github.io/background-prompt-workshop/",
        label: "BACKGROUND",
        purpose: "背景を一つの場面として設計",
        thumbnail: {
          src: "/thumbnails/background-prompt-workshop.webp",
          alt: "背景プロンプト工房の操作画面。「雨の夜の街」を読み込み、左で場所や空間を選ぶと右に背景プロンプトが表示されている。",
        },
      },
      {
        title: "ポーズ・構図プロンプト工房",
        description:
          "姿勢・視線・画角を整理し、矛盾のない構図プロンプトに。",
        href: "https://nyuriwossan.github.io/pose-composition-workshop/",
        label: "POSE / COMPOSITION",
        purpose: "ポーズとカメラ構図を組み立てる",
        thumbnail: {
          src: "/thumbnails/pose-composition-workshop.webp",
          alt: "ポーズ・構図プロンプト工房の確認と出力画面。立ち姿のプリセットから作った構造と、英語のプロンプトが並んでいる。",
        },
      },
      {
        title: "キャラ挿絵プロンプト工房",
        description:
          "キャラの設定を固定し、場面ごとの仕草や表情を挿絵用の英語プロンプトに。",
        href: "https://nyuriwossan.github.io/character-scene-prompt-workshop/",
        label: "CHARACTER SCENE",
        purpose: "同じキャラで物語の一場面を描く",
        thumbnail: {
          src: "/thumbnails/character-scene-prompt-workshop.webp",
          alt: "キャラ挿絵プロンプト工房の編集室。場面のプリセットと編集中のシーンが並ぶ。",
        },
      },
      {
        title: "画風調合工房",
        description:
          "線や塗りのタグに強弱をつけ、PixAI・NovelAI向けのプロンプトに。",
        href: "https://nyuriwossan.github.io/style-blending-workshop/",
        label: "STYLE BLENDING",
        purpose: "描線や塗りの強さを調合する",
        thumbnail: {
          src: "/thumbnails/style-blending-workshop.webp",
          alt: "画風調合工房の調合画面。画風や品質、仕上げのタグを選んで組み合わせる。",
        },
      },
    ],
  },
  {
    id: "look",
    title: "Look / Fashion",
    shortTitle: "外見・衣装",
    subtitle: "顔立ちや体つきから衣装まで、ひとりの姿を描き分ける。",
    tools: [
      {
        title: "キャラクター外見設計工房",
        description:
          "部位ごとに選んだ外見を英語タグに変換。顔の設定は保存して使い回せる。",
        href: "https://nyuriwossan.github.io/character-appearance-prompt-workshop/",
        label: "APPEARANCE",
        purpose: "顔・髪・体つきを部位ごとに設計",
        thumbnail: {
          src: "/thumbnails/character-appearance-prompt-workshop.webp",
          alt: "キャラクター外見設計工房の出力画面。選んだ9項目から、短縮・詳細・素体の3種類のプロンプトが生成されている。",
        },
      },
      {
        title: "獣人プロンプト工房",
        description:
          "種族・獣化度・表情を選ぶだけで、獣人キャラのプロンプトが完成。",
        href: "https://nyuriwossan.github.io/kemono-prompt-workshop/",
        label: "KEMONO",
        purpose: "種族と獣化レベルから獣人を作る",
        thumbnail: {
          src: "/thumbnails/kemono-prompt-workshop.webp",
          alt: "獣人プロンプト工房の操作画面。動物アイコンから種族を選び、右側に日本語設定と英語プロンプトが完成している。",
        },
      },
      {
        title: "衣装プロンプト工房",
        description:
          "プリセットや細かな選択から、衣装を一着の英語プロンプトに。",
        href: "https://nyuriwossan.github.io/outfit-prompt-workshop/",
        label: "OUTFIT",
        purpose: "衣装の形・素材・配色を組み立てる",
        thumbnail: {
          src: "/thumbnails/outfit-prompt-workshop.webp",
          alt: "衣装プロンプト工房で「騎士」のプリセットを開いた画面。配色の見本と、衣装の英語プロンプトが表示されている。",
        },
      },
      {
        title: "美青年衣装仕立て工房",
        description:
          "248種の衣装見本を選び、ガチャで好みの衣装プロンプトに。",
        href: "https://nyuriwossan.github.io/bishounen-tailor-atelier/",
        label: "BISHOUNEN TAILOR",
        purpose: "衣装見本を眺めながら仕立てる",
        thumbnail: {
          src: "/thumbnails/bishounen-tailor-atelier.webp",
          alt: "美青年衣装仕立て工房の衣装系統を選ぶ画面。ゴシックや王宮・貴族などの衣装見本と、右に仕立てメモが並んでいる。",
        },
      },
      {
        title: "コンセプトファッション工房",
        description:
          "感情・神話・民族衣装などのモチーフを、映える衣装プロンプトに。",
        href: "https://nyuriwossan.github.io/concept-fashion-workshop/",
        label: "CONCEPT FASHION",
        purpose: "テーマを衣装デザインに変換",
        thumbnail: {
          src: "/thumbnails/concept-fashion-workshop.webp",
          alt: "コンセプトファッション工房の操作画面。大きなテーマを選ぶと、右側に仕立て上がりの衣装プロンプトが表示されている。",
        },
      },
      {
        title: "衣装設計工房 — Costume Builder",
        description:
          "服に襟や袖を留め、重ね着まで英語プロンプトに。仕立てた衣装は保存して再利用。",
        href: "https://nyuriwossan.github.io/costume-builder/",
        label: "COSTUME BUILDER",
        purpose: "襟や袖から重ね着まで設計",
        thumbnail: {
          src: "/thumbnails/costume-builder.webp",
          alt: "衣装設計工房の開始画面。衣装の仕立て方と、設計やライブラリへの入口。",
        },
      },
    ],
  },
  {
    id: "training",
    title: "LoRA / Training",
    shortTitle: "LoRA学習",
    subtitle: "学習の設計を、抜けなく丁寧に。",
    tools: [
      {
        title: "LoRA学習プロンプト工房",
        description:
          "生成環境・目的・属性の配分を決め、学習画像のプロンプトを一括で計画。",
        href: "https://nyuriwossan.github.io/lora-training-prompt-workshop/",
        label: "LORA TRAINING",
        purpose: "学習用画像セットを計画する",
        thumbnail: {
          src: "/thumbnails/lora-training-prompt-workshop.webp",
          alt: "LoRA学習プロンプト工房の計画確認画面。30枚の学習計画と、構図・顔の向きなどの属性配分がグラフで表示されている。",
        },
      },
    ],
  },
  {
    id: "character",
    title: "Character / OC",
    shortTitle: "キャラ設定",
    subtitle: "まだ名前のない誰かに、輪郭を与える。",
    tools: [
      {
        title: "創作OCメーカー",
        description:
          "名前だけでも、設定まるごとでも。生まれたOCを図鑑や相関図にまとめられる。",
        href: "https://nyuriwossan.github.io/creative-oc-maker/",
        label: "OC MAKER",
        purpose: "オリジナルキャラを自動生成",
        thumbnail: {
          src: "/thumbnails/creative-oc-maker.webp",
          alt: "創作OCメーカーの生成結果。キャッチコピー、名前、年齢、外見、性格などのプロフィールが一覧になっている。",
        },
      },
      {
        title: "創作OC保管倉庫",
        description:
          "OCの設定・プロット・画像をまとめて保存。タグで絞り込みもできる。",
        href: "https://nyuriwossan.github.io/oc-souko/",
        label: "OC ARCHIVE",
        purpose: "キャラ設定を保管・整理する",
        thumbnail: {
          src: "/thumbnails/oc-souko.webp",
          alt: "創作OC保管倉庫の一覧画面。検索欄とタグの絞り込みの下に、保存したOCがカードで並んでいる。",
        },
      },
      {
        title: "創作職業辞典",
        alias: "Creative Occupation Atlas",
        description:
          "職業と世界観を選ぶと、派生職業の一覧やガチャでキャラの仕事が見つかる。",
        href: "https://nyuriwossan.github.io/creative-occupation-atlas/",
        label: "OCCUPATION",
        purpose: "世界観に合う職業を探す・引く",
        thumbnail: {
          src: "/thumbnails/creative-occupation-atlas.webp",
          alt: "創作職業辞典の一覧画面。魔法使いとファンタジーを選び、29件の派生職業とガチャのボタンが表示されている。",
        },
      },
    ],
  },
  {
    id: "ai-chat",
    title: "AI Chat / Roleplay",
    shortTitle: "AIチャット",
    subtitle: "物語を走らせる前に、人格・プロット・ロアブック・紹介文を整える。",
    tools: [
      {
        title: "プロット設計工房",
        description:
          "カードを選び、Zeta・Zetter向けの指示文を作成。",
        href: "https://nyuriwossan.github.io/plot-workshop/",
        label: "PLOT DESIGN",
        purpose: "AIチャットの設定を組み立てる",
        thumbnail: {
          src: "/thumbnails/plot-workshop.webp",
          alt: "プロット設計工房のカード選択画面。困りごとを防ぐカードをオンにすると、指示文と字数の目安が表示されている。",
        },
      },
      {
        title: "Lorebook Lab",
        alias: "ロアブック検証ラボ",
        description:
          "キーワードの一致箇所や誤発火・拾い漏れを確認。",
        href: "https://nyuriwossan.github.io/lorebook-lab/",
        label: "LOREBOOK",
        purpose: "ロアブックの発火候補を検証",
        thumbnail: {
          src: "/thumbnails/lorebook-lab.webp",
          alt: "Lorebook Labの照合画面。ユーザー発言とAI生成文を入れ、一致したキーワードの件数と項目が表示されている。",
        },
      },
      {
        title: "AIチャット装飾工房",
        description:
          "33種のテンプレートから飾りつきの文章を作成。ZETA向けの見え方も確認できる。",
        href: "https://nyuriwossan.github.io/chat-deco-workshop/",
        label: "CHAT DECO",
        purpose: "紹介文や設定をきれいに飾る",
        thumbnail: {
          src: "/thumbnails/chat-deco-workshop.webp",
          alt: "AIチャット装飾工房でキャラクター紹介テンプレートを編集している画面。左に王宮スタイルの入力欄、右にZETA紹介文向けの暗い背景のプレビューが並んでいる。",
        },
      },
      {
        title: "キャラ人格調律工房",
        description:
          "スライダーで性格を調整し、AIチャット用の行動規則をMarkdownで出力。",
        href: "https://nyuriwossan.github.io/persona-tuning-workshop/",
        label: "PERSONA TUNING",
        purpose: "関係の深まりに合わせて人格を調律",
        thumbnail: {
          src: "/thumbnails/persona-tuning-workshop.webp",
          alt: "キャラ人格調律工房で単独人格と段階変化型を切り替え、調律する項目を選ぶ画面。",
        },
      },
    ],
  },
  {
    id: "support",
    title: "Idea / Support",
    shortTitle: "アイデア・制作支援",
    subtitle: "物語のタネを引き、色や文字、音楽、紹介画像まで作品づくりを支える。",
    tools: [
      {
        title: "創作アイデアガチャ",
        description:
          "世界観・ジャンル・関係性を引き、気に入った要素は固定して引き直し。",
        href: "https://nyuriwossan.github.io/creative-idea-gacha/",
        label: "IDEA GACHA",
        purpose: "物語のタネをガチャで引く",
        thumbnail: {
          src: "/thumbnails/creative-idea-gacha.webp",
          alt: "創作アイデアガチャの抽選結果。世界観・ジャンル・関係性のカードに、それぞれ固定と引き直しのボタンがある。",
        },
      },
      {
        title: "世界観設計工房",
        alias: "Worldbuilding Studio",
        description:
          "22の分野から選んで世界を設計。矛盾を点検し、設定資料やAI用の文章に。",
        href: "https://nyuriwossan.github.io/worldbuilding-studio/",
        label: "WORLDBUILDING",
        purpose: "国・文化・魔法まで世界観を設計",
        thumbnail: {
          src: "/thumbnails/worldbuilding-studio.webp",
          alt: "世界観設計工房の海図の画面。見本の世界「霧の三国」を開き、決めた分野が海の上の陸地として表示されている。",
        },
      },
      {
        title: "美青年錬成ガチャ",
        description:
          "容姿や衣装を組み合わせ、画像生成用プロンプトを作成。",
        href: "https://nyuriwossan.github.io/bishounen-prompt-gacha/",
        label: "BISHOUNEN GACHA",
        purpose: "美青年をランダム生成",
        thumbnail: {
          src: "/thumbnails/bishounen-prompt-gacha.webp",
          alt: "美青年錬成ガチャの抽選結果。錬成された人物の名前と特徴の下に、抽選モードとおまかせスタイルが並んでいる。",
        },
      },
      {
        title: "AI画像生成タグ・フレーズ辞典",
        description:
          "「眠そう」など日本語で検索し、英語タグや近い表現を見つけられる。",
        href: "https://nyuriwossan.github.io/ai-image-tag-dictionary/",
        label: "TAG DICTIONARY",
        purpose: "日本語から画像生成タグを探す",
        thumbnail: {
          src: "/thumbnails/ai-image-tag-dictionary.webp",
          alt: "AI画像生成タグ・フレーズ辞典で「眠そう」と検索した画面。近い候補と、英語タグつきの検索結果が表示されている。",
        },
      },
      {
        title: "にゅりカラーパレット工房",
        description:
          "色を見比べ、PixAIのTsubaki.3用にHEXコードと比率をまとめる。",
        href: "https://nyuriwossan.github.io/nyuri-color-palette-workshop/",
        label: "COLOR PALETTE",
        purpose: "色の組み合わせと比率を決める",
        thumbnail: {
          src: "/thumbnails/nyuri-color-palette-workshop.webp",
          alt: "にゅりカラーパレット工房で全体・人物・背景を切り替え、色と比率を調整する画面。",
        },
      },
      {
        title: "オリジナルフォント＆ロゴ制作工房",
        description:
          "iPadで描いた文字をタイトルロゴに。フォントもOTFで書き出せる。",
        href: "https://nyuriwossan.github.io/font-logo-workshop/",
        label: "FONT & LOGO",
        purpose: "手書き文字からロゴやフォントを作る",
        thumbnail: {
          src: "/thumbnails/font-logo-workshop.webp",
          alt: "オリジナルフォント＆ロゴ制作工房の文字編集画面。文字一覧から描きたい一字を選べる。",
        },
      },
      {
        title: "作品紹介画像工房",
        alias: "Story Showcase Studio",
        description:
          "テーマとレイアウトを選び、作品や登場人物の紹介画像を作る。",
        href: "https://nyuriwossan.github.io/story-showcase-studio/",
        label: "SHOWCASE",
        purpose: "作品の紹介画像をデザインする",
        thumbnail: {
          src: "/thumbnails/story-showcase-studio.webp",
          alt: "作品紹介画像工房の編集画面。王宮のテーマで作った紹介画像のひな型と、編集メニューが表示されている。",
        },
      },
      {
        title: "音楽プロンプト工房",
        alias: "Music Prompt Studio",
        description:
          "気分や楽器、曲の展開を選び、音楽生成AI向けのプロンプトに。",
        href: "https://nyuriwossan.github.io/music-prompt-studio/",
        label: "MUSIC PROMPT",
        purpose: "楽器と展開から曲を設計する",
        thumbnail: {
          src: "/thumbnails/music-prompt-studio.webp",
          alt: "音楽プロンプト工房の楽器構成エディター。RPG戦闘曲のサンプルで、楽器ごとの演奏と休止が表に並んでいる。",
        },
      },
      {
        title: "個人開発AI依頼文工房",
        description:
          "作りたいツールやゲームを、AIに頼める開発の依頼文にまとめる。",
        href: "https://nyuriwossan.github.io/dev-ai-prompt-workshop/",
        label: "DEV PROMPT",
        purpose: "ツール作りをAIに頼む文を作る",
        thumbnail: {
          src: "/thumbnails/dev-ai-prompt-workshop.webp",
          alt: "個人開発AI依頼文工房の出力画面。質問への答えから組み立てた、アイデア相談用の依頼文が表示されている。",
        },
      },
    ],
  },
];

export type AuthorLink = {
  /** サービス名 */
  service: string;
  /** そこで見られるもの */
  description: string;
  href: string;
  /** 表示する小さなアイコンの種類 */
  icon: "palette" | "chat" | "note";
};

/** 創作ページの作者紹介欄に出す活動先（教育ページでは使わない） */
export const authorLinks: AuthorLink[] = [
  {
    service: "PixAI",
    description: "イラスト・LoRA",
    href: "https://pixai.art/@nyuriwo",
    icon: "palette",
  },
  {
    service: "Zeta",
    description: "AIキャラクター",
    href: "https://zeta-ai.io/@nyuriwossan?share_id=p2sxfxagu",
    icon: "chat",
  },
  {
    service: "X",
    description: "制作記録・お知らせ",
    href: "https://x.com/nyuriwo_ssan?s=11&t=5dVi2HGlu-DC1pLqi3RZCg",
    icon: "note",
  },
];

/** 創作ツールの総数（登録データから自動計算） */
export const creativeToolCount = creativeGroups.reduce(
  (total, group) => total + group.tools.length,
  0,
);

/** 創作カテゴリ数（登録データから自動計算） */
export const creativeCategoryCount = creativeGroups.length;

/** 2桁ゼロ埋め（01, 02 …） */
export function pad2(value: number) {
  return String(value).padStart(2, "0");
}
