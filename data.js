/**
 * Darksan Works — 公開ホームページ・Webアプリ定義データ
 * 新しいHPを追加する場合は SITES 配列に1件追加するだけで自動的に反映されます。
 */

window.PORTAL_DATA = {
  categories: [
    { id: "all", label: "すべて" },
    { id: "learning", label: "学習・図鑑" },
    { id: "explore", label: "クイズ・地図" },
    { id: "official", label: "公式サイト・制作実績" },
  ],

  sites: [
    {
      id: "hisator-notebook",
      order: 1,
      title: "HisatorNotebook 公式サイト",
      subtitle: "Windows / Android 統合ノートアプリ",
      url: "https://hisator-notebook.com/",
      domain: "hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/HisatorNotebook",
      category: "official",
      categoryLabel: "公式サイト",
      ecosystem: "hisator",
      updatedAt: "2026-12-02",
      createdAt: "2026-08-03",
      swatch: "#2C6584",
      summary:
        "マインドマップ・フリーノート・PDF・動画編集を1つにまとめた Windows / Android 向けノートアプリの公式ホームページ。9言語対応・拡張機能紹介ページ併設。",
      details:
        "HisatorNotebook 本体のダウンロード案内・機能紹介・料金・AI連携（Gemini / ChatGPT / Claude・3大 AI CLI）・ブラウザ拡張機能ページまでを網羅したフラッグシップ公式サイトです。日本語のほか英語・中国語・韓国語・ドイツ語・フランス語・スペイン語・ポルトガル語・ロシア語の多言語ページを備えています。",
      metrics: ["Windows / Android", "9言語対応", "拡張機能ページ併設"],
      features: [
        "Windows 版・Android 版の最新ダウンロード案内と機能詳細（features-windows / features-android）",
        "AI 連携ページ（Gemini / ChatGPT / Claude および 3大 AI CLI 対応）",
        "日本語を含む 9 言語の多言語ルート（en / zh / ko / de / fr / es / pt / ru）",
        "Chrome / Edge / Firefox 向けブラウザ拡張機能ページ（extensions.html）を併設",
      ],
      tags: [
        "HisatorNotebook",
        "ヒサトール",
        "ノート",
        "マインドマップ",
        "PDF",
        "動画編集",
        "Windows",
        "Android",
        "公式",
        "多言語",
        "拡張機能",
      ],
      extraLinks: [
        {
          label: "ブラウザ拡張機能ページ",
          url: "https://hisator-notebook.com/extensions.html",
        },
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HisatorNotebook 公式サイトのプレビュー">
          <rect width="480" height="300" fill="#EEF3F8"/>
          <circle cx="96" cy="56" r="110" fill="#5E8CA6" fill-opacity="0.10"/>
          <circle cx="408" cy="248" r="120" fill="#4E8F7C" fill-opacity="0.10"/>
          <!-- Browser top chrome -->
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#CBD9E4" stroke-width="1.5"/>
          <rect x="26" y="22" width="428" height="30" rx="12" fill="#E1EAF3"/>
          <rect x="26" y="40" width="428" height="12" fill="#E1EAF3"/>
          <circle cx="44" cy="37" r="4" fill="#93A7B4"/>
          <circle cx="58" cy="37" r="4" fill="#93A7B4"/>
          <circle cx="72" cy="37" r="4" fill="#93A7B4"/>
          <rect x="148" y="30" width="184" height="14" rx="7" fill="#FFFFFF" stroke="#CBD9E4"/>
          <!-- Left hero typography block -->
          <rect x="46" y="76" width="66" height="8" rx="4" fill="#2C6584" fill-opacity="0.22"/>
          <rect x="46" y="96" width="142" height="14" rx="4" fill="#16232C"/>
          <rect x="46" y="118" width="116" height="14" rx="4" fill="#16232C" fill-opacity="0.82"/>
          <rect x="46" y="146" width="152" height="7" rx="3.5" fill="#5E7787" fill-opacity="0.45"/>
          <rect x="46" y="160" width="132" height="7" rx="3.5" fill="#5E7787" fill-opacity="0.35"/>
          <rect x="46" y="186" width="76" height="26" rx="6" fill="#2C6584"/>
          <rect x="130" y="186" width="66" height="26" rx="6" fill="#EEF3F8" stroke="#CBD9E4"/>
          <!-- Right mindmap diagram card -->
          <rect x="224" y="72" width="208" height="184" rx="10" fill="#F7FAFC" stroke="#CBD9E4"/>
          <path d="M328 164 C306 164, 294 126, 266 116" fill="none" stroke="#2C6584" stroke-width="2.2"/>
          <path d="M328 164 C350 164, 364 126, 390 116" fill="none" stroke="#4E8F7C" stroke-width="2.2"/>
          <path d="M328 164 C306 164, 294 202, 268 212" fill="none" stroke="#5E8CA6" stroke-width="2.2"/>
          <path d="M328 164 C352 164, 364 202, 390 212" fill="none" stroke="#2C6584" stroke-width="2.2" stroke-opacity="0.65"/>
          <rect x="296" y="148" width="64" height="32" rx="8" fill="#2C6584"/>
          <rect x="308" y="161" width="40" height="6" rx="3" fill="#FFFFFF"/>
          <rect x="238" y="102" width="54" height="24" rx="6" fill="#FFFFFF" stroke="#2C6584" stroke-width="1.5"/>
          <rect x="364" y="102" width="54" height="24" rx="6" fill="#FFFFFF" stroke="#4E8F7C" stroke-width="1.5"/>
          <rect x="238" y="200" width="54" height="24" rx="6" fill="#FFFFFF" stroke="#5E8CA6" stroke-width="1.5"/>
          <rect x="364" y="200" width="54" height="24" rx="6" fill="#FFFFFF" stroke="#93A7B4" stroke-width="1.5"/>
          <rect x="249" y="111" width="32" height="5" rx="2.5" fill="#2C6584" fill-opacity="0.7"/>
          <rect x="375" y="111" width="32" height="5" rx="2.5" fill="#4E8F7C" fill-opacity="0.75"/>
          <rect x="249" y="209" width="32" height="5" rx="2.5" fill="#5E8CA6" fill-opacity="0.75"/>
          <rect x="375" y="209" width="32" height="5" rx="2.5" fill="#5E7787" fill-opacity="0.65"/>
          <!-- Bottom feature chips -->
          <rect x="46" y="230" width="46" height="16" rx="4" fill="#E1EAF3"/>
          <rect x="98" y="230" width="46" height="16" rx="4" fill="#E1EAF3"/>
          <rect x="150" y="230" width="46" height="16" rx="4" fill="#E1EAF3"/>
        </svg>`,
    },
    {
      id: "studylab",
      order: 2,
      title: "StudyLab（総合学習帳）",
      subtitle: "中学〜大学入試 全13教科 総合Web学習アプリ",
      url: "https://study-lab.hisator-notebook.com/",
      domain: "study-lab.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/STEM-Formulas",
      category: "learning",
      categoryLabel: "学習・図鑑",
      ecosystem: "hisator",
      updatedAt: "2026-12-02",
      createdAt: "2026-11-28",
      swatch: "#2563EB",
      summary:
        "中学〜大学入試の全13教科（数学・理科・英語・国語・中学社会・日本史・世界史・地理・公民・情報Ⅰ）を、全件専用図解・要点・入試演習・英単語11,009語で学べる総合学習アプリ。",
      details:
        "教科書目次どおりの章立てで全13教科・1,005項目の公式や要点を収録し、100%専用Canvas図解をカード表面に表示。古典文学史年表、教科書定番作品の要点、英単語11,009語アプリ統合、習得チェックとログイン不要のブラウザ自動保存を備えています。",
      metrics: ["全13教科", "1,005項目図解", "英単語11,009語統合"],
      features: [
        "数学・物理・化学・生物・地学・英語・国語・中学社会・日本史・世界史・地理・公民・情報Ⅰの全13教科",
        "公式・文法・作品・要点 1,005項目すべてに専用 Canvas 図解付き（用語339・194章・演習108）",
        "古典文学史年表（上代〜近世）と中学・高校の教科書定番作品まとめを収録",
        "英単語11,009語（学習カード・聞き流し・4択テスト）をタブ1つで切替可能",
        "ログイン不要でブラウザに自動保存・引き継ぎコード / JSON バックアップ対応",
      ],
      tags: [
        "StudyLab",
        "総合学習帳",
        "STEM",
        "勉強",
        "受験",
        "中学",
        "高校",
        "大学入試",
        "数学",
        "物理",
        "化学",
        "生物",
        "地学",
        "英語",
        "国語",
        "日本史",
        "世界史",
        "地理",
        "公民",
        "情報",
        "図解",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="StudyLab 総合学習帳のプレビュー">
          <rect width="480" height="300" fill="#F4F6FA"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#D8E0EC" stroke-width="1.5"/>
          <!-- Sidebar -->
          <rect x="26" y="22" width="114" height="256" rx="12" fill="#EEF1F7"/>
          <rect x="128" y="22" width="12" height="256" fill="#EEF1F7"/>
          <line x1="140" y1="22" x2="140" y2="278" stroke="#D8E0EC"/>
          <rect x="40" y="42" width="66" height="10" rx="4" fill="#0F172A"/>
          <rect x="40" y="68" width="84" height="22" rx="6" fill="#2563EB" fill-opacity="0.14"/>
          <rect x="48" y="76" width="52" height="6" rx="3" fill="#2563EB"/>
          <rect x="48" y="104" width="60" height="6" rx="3" fill="#64748B" fill-opacity="0.6"/>
          <rect x="48" y="124" width="48" height="6" rx="3" fill="#64748B" fill-opacity="0.45"/>
          <rect x="48" y="144" width="68" height="6" rx="3" fill="#64748B" fill-opacity="0.45"/>
          <rect x="48" y="164" width="54" height="6" rx="3" fill="#64748B" fill-opacity="0.45"/>
          <rect x="48" y="184" width="62" height="6" rx="3" fill="#64748B" fill-opacity="0.45"/>
          <!-- Subject color dots -->
          <circle cx="48" cy="236" r="5" fill="#2563EB"/>
          <circle cx="64" cy="236" r="5" fill="#0D9488"/>
          <circle cx="80" cy="236" r="5" fill="#D97706"/>
          <circle cx="96" cy="236" r="5" fill="#DC2626"/>
          <circle cx="112" cy="236" r="5" fill="#4F46E5"/>
          <!-- Main top subject pills -->
          <rect x="160" y="40" width="54" height="20" rx="10" fill="#2563EB"/>
          <rect x="220" y="40" width="54" height="20" rx="10" fill="#E6F4F1"/>
          <rect x="280" y="40" width="54" height="20" rx="10" fill="#FEF3C7"/>
          <rect x="340" y="40" width="54" height="20" rx="10" fill="#FCE7F3"/>
          <!-- Formula diagram card -->
          <rect x="160" y="76" width="272" height="178" rx="10" fill="#F7F9FC" stroke="#DCE3EE"/>
          <!-- Coordinate axes & parabola -->
          <line x1="184" y1="186" x2="334" y2="186" stroke="#94A3B8" stroke-width="1.4"/>
          <line x1="258" y1="100" x2="258" y2="212" stroke="#94A3B8" stroke-width="1.4"/>
          <path d="M196 112 Q258 238 320 112" fill="none" stroke="#2563EB" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="258" cy="175" r="4.5" fill="#D97706"/>
          <line x1="204" y1="148" x2="314" y2="148" stroke="#0D9488" stroke-width="1.4" stroke-dasharray="4 4"/>
          <!-- Right formula callout -->
          <rect x="350" y="100" width="66" height="12" rx="4" fill="#0F172A" fill-opacity="0.82"/>
          <rect x="350" y="120" width="58" height="7" rx="3.5" fill="#64748B" fill-opacity="0.5"/>
          <rect x="350" y="134" width="48" height="7" rx="3.5" fill="#64748B" fill-opacity="0.4"/>
          <rect x="350" y="160" width="66" height="26" rx="6" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-opacity="0.35"/>
          <rect x="350" y="196" width="66" height="26" rx="6" fill="#0D9488" fill-opacity="0.12" stroke="#0D9488" stroke-opacity="0.35"/>
          <rect x="184" y="226" width="128" height="10" rx="4" fill="#0F172A" fill-opacity="0.15"/>
        </svg>`,
    },
    {
      id: "it-lab",
      order: 3,
      title: "IT図鑑（IT-lab）",
      subtitle: "IT技術用語・67資格試験・図解・演習アプリ",
      url: "https://it-lab.hisator-notebook.com/",
      domain: "it-lab.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/IT-lab",
      category: "learning",
      categoryLabel: "学習・図鑑",
      ecosystem: "hisator",
      updatedAt: "2026-12-02",
      createdAt: "2026-12-01",
      swatch: "#304CCA",
      summary:
        "全2,295語のIT技術用語、12グループ・67資格試験別の用語一覧、214図解、836実装例、全5,109問（実践シナリオ文章題含む）を備えたオフライン対応の学習Webアプリ。",
      details:
        "IPA国家試験・クラウド・ネットワーク・Linux・Java・Python・AI/データ・Salesforce・SAP・MOSなど全67資格に対応。図解（Mermaidソース表示対応）や実装例に加えて、本試験レベルの事例シナリオ文章題で実戦的に学べます。",
      metrics: ["2,295語・18分野", "67資格試験対応", "5,109問演習"],
      features: [
        "標準1,919語・発展376語の全2,295語を18分野に体系化",
        "12グループ・全67資格試験ごとの専用用語一覧と出題範囲フィルタ",
        "214件のシーケンス図・フロー図（Mermaid ソース表示・コピー対応）と 836件の実装例",
        "意味選択・用語同定・実践シナリオ文章題（519問）を含む全5,109問の演習モード",
      ],
      tags: [
        "IT図鑑",
        "IT-lab",
        "資格",
        "IPA",
        "基本情報",
        "応用情報",
        "ネットワーク",
        "クラウド",
        "Linux",
        "Python",
        "Java",
        "AI",
        "プログラミング",
        "用語集",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IT図鑑 IT-lab のプレビュー">
          <rect width="480" height="300" fill="#F5F7FB"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E1E7F0" stroke-width="1.5"/>
          <!-- Topbar -->
          <rect x="26" y="22" width="428" height="40" rx="12" fill="#17213A"/>
          <rect x="26" y="48" width="428" height="14" fill="#17213A"/>
          <rect x="44" y="37" width="76" height="10" rx="4" fill="#FFFFFF"/>
          <rect x="136" y="35" width="160" height="14" rx="7" fill="#FFFFFF" fill-opacity="0.16"/>
          <rect x="378" y="34" width="58" height="16" rx="8" fill="#304CCA"/>
          <!-- Left architecture sequence diagram -->
          <rect x="44" y="80" width="218" height="178" rx="10" fill="#F8FAFD" stroke="#E1E7F0"/>
          <rect x="58" y="94" width="52" height="22" rx="5" fill="#EEF1FD" stroke="#304CCA" stroke-width="1.4"/>
          <rect x="130" y="94" width="52" height="22" rx="5" fill="#EEF1FD" stroke="#304CCA" stroke-width="1.4"/>
          <rect x="200" y="94" width="48" height="22" rx="5" fill="#EAF8F0" stroke="#157F4B" stroke-width="1.4"/>
          <line x1="84" y1="116" x2="84" y2="240" stroke="#C9D4E5" stroke-dasharray="4 3"/>
          <line x1="156" y1="116" x2="156" y2="240" stroke="#C9D4E5" stroke-dasharray="4 3"/>
          <line x1="224" y1="116" x2="224" y2="240" stroke="#C9D4E5" stroke-dasharray="4 3"/>
          <line x1="86" y1="144" x2="152" y2="144" stroke="#304CCA" stroke-width="2"/>
          <polygon points="154,144 147,140 147,148" fill="#304CCA"/>
          <line x1="158" y1="176" x2="220" y2="176" stroke="#157F4B" stroke-width="2"/>
          <polygon points="222,176 215,172 215,180" fill="#157F4B"/>
          <line x1="222" y1="208" x2="88" y2="208" stroke="#4A5772" stroke-width="1.8" stroke-dasharray="5 3"/>
          <polygon points="86,208 93,204 93,212" fill="#4A5772"/>
          <!-- Right code + exam badge cards -->
          <rect x="278" y="80" width="158" height="84" rx="10" fill="#17213A"/>
          <rect x="292" y="96" width="56" height="6" rx="3" fill="#6E8BFF"/>
          <rect x="292" y="110" width="112" height="6" rx="3" fill="#CBD5E1" fill-opacity="0.75"/>
          <rect x="304" y="124" width="92" height="6" rx="3" fill="#86EFAC" fill-opacity="0.8"/>
          <rect x="292" y="138" width="76" height="6" rx="3" fill="#CBD5E1" fill-opacity="0.5"/>
          <!-- Certification badges grid -->
          <rect x="278" y="178" width="74" height="36" rx="8" fill="#EEF1FD" stroke="#CCD5F7"/>
          <rect x="362" y="178" width="74" height="36" rx="8" fill="#EAF8F0" stroke="#B4E4C9"/>
          <rect x="278" y="222" width="74" height="36" rx="8" fill="#FFF6E5" stroke="#F3D69B"/>
          <rect x="362" y="222" width="74" height="36" rx="8" fill="#F8FAFD" stroke="#E1E7F0"/>
          <rect x="292" y="193" width="46" height="6" rx="3" fill="#304CCA"/>
          <rect x="376" y="193" width="46" height="6" rx="3" fill="#157F4B"/>
          <rect x="292" y="237" width="46" height="6" rx="3" fill="#9A5B00"/>
          <rect x="376" y="237" width="46" height="6" rx="3" fill="#4A5772"/>
        </svg>`,
    },
    {
      id: "furusato",
      order: 4,
      title: "ふるさと図鑑",
      subtitle: "全国47都道府県 名所・方言・郷土料理・お土産",
      url: "https://furusato.hisator-notebook.com/",
      domain: "furusato.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/furusato",
      category: "learning",
      categoryLabel: "学習・図鑑",
      ecosystem: "hisator",
      updatedAt: "2026-12-02",
      createdAt: "2026-12-01",
      swatch: "#A83C54",
      summary:
        "日本地図から47都道府県を選び、名所423件・方言1,034件・郷土料理1,368件・お土産485件（全3,310件）を旅するようにめぐれるインタラクティブ図鑑Webアプリ。",
      details:
        "北海道から沖縄まで8地方を淡彩カラーで色分けしたインタラクティブ日本地図を搭載。八地方の絶景水彩画ギャラリーや、世界遺産・日本三景・温泉街・名城・四季の5テーマ横断探索、ランダム旅先「おまかせ」機能も備えています。",
      metrics: ["47都道府県地図", "全3,310件収録", "郷土料理1,368品"],
      features: [
        "8地方色分け・ズーム＆ドラッグ・沖縄挿入図・キーボード操作対応の日本地図",
        "名所・景勝地 423件（Google マップ連携付き）と八地方の水彩画ギャラリー",
        "方言 1,034件・郷土料理 1,368件（農水省「うちの郷土料理」収録）・お土産 485件",
        "「世界遺産」「名湯・温泉街」「名城・歴史街並み」など5テーマの全国横断探索",
      ],
      tags: [
        "ふるさと図鑑",
        "furusato",
        "都道府県",
        "日本地図",
        "旅行",
        "名所",
        "観光",
        "方言",
        "郷土料理",
        "お土産",
        "グルメ",
        "温泉",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ふるさと図鑑のプレビュー">
          <rect width="480" height="300" fill="#FDF5F6"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#ECDCE0" stroke-width="1.5"/>
          <!-- Stylized Japanese archipelago in 8 regional pastel colors -->
          <rect x="42" y="38" width="234" height="224" rx="10" fill="#FFFAFB" stroke="#ECDCE0"/>
          <!-- Hokkaido -->
          <path d="M214 58 L244 50 L258 68 L242 84 L222 86 L210 74 Z" fill="#A8D5E2" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Tohoku -->
          <path d="M206 94 L224 92 L228 134 L206 138 L198 118 Z" fill="#B5DDB8" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Kanto -->
          <path d="M204 138 L226 136 L224 164 L198 164 Z" fill="#F4D3A4" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Chubu -->
          <path d="M174 136 L204 138 L198 172 L168 172 Z" fill="#F3C1CC" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Kinki -->
          <path d="M148 158 L174 156 L172 188 L146 186 Z" fill="#D4BFE6" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Chugoku -->
          <path d="M106 164 L148 160 L146 184 L106 186 Z" fill="#EED79C" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Shikoku -->
          <path d="M116 192 L148 190 L146 212 L114 210 Z" fill="#A8DCCB" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Kyushu -->
          <path d="M74 188 L104 186 L102 226 L78 230 L70 208 Z" fill="#F4BCA9" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Okinawa inset -->
          <rect x="52" y="50" width="52" height="36" rx="6" fill="#FFFFFF" stroke="#ECDCE0"/>
          <path d="M68 74 L84 62 L90 66 L74 78 Z" fill="#F4BCA9"/>
          <!-- Active location marker -->
          <circle cx="162" cy="172" r="7" fill="#A83C54"/>
          <circle cx="162" cy="172" r="3" fill="#FFFFFF"/>
          <!-- Right prefecture editorial detail card -->
          <rect x="292" y="38" width="146" height="224" rx="10" fill="#FDF5F6" stroke="#ECDCE0"/>
          <rect x="306" y="54" width="56" height="16" rx="8" fill="#FAE8EC"/>
          <rect x="314" y="60" width="40" height="4" rx="2" fill="#A83C54"/>
          <rect x="306" y="82" width="102" height="12" rx="4" fill="#2A2024"/>
          <rect x="306" y="102" width="118" height="6" rx="3" fill="#7F7076" fill-opacity="0.5"/>
          <rect x="306" y="114" width="96" height="6" rx="3" fill="#7F7076" fill-opacity="0.4"/>
          <!-- 4 category mini cards -->
          <rect x="306" y="136" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
          <rect x="368" y="136" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
          <rect x="306" y="192" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
          <rect x="368" y="192" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
          <circle cx="322" cy="152" r="6" fill="#A83C54" fill-opacity="0.22"/>
          <circle cx="384" cy="152" r="6" fill="#4E8F7C" fill-opacity="0.26"/>
          <circle cx="322" cy="208" r="6" fill="#D97706" fill-opacity="0.24"/>
          <circle cx="384" cy="208" r="6" fill="#7C3AED" fill-opacity="0.2"/>
          <rect x="316" y="168" width="34" height="5" rx="2.5" fill="#5A4D52" fill-opacity="0.6"/>
          <rect x="378" y="168" width="34" height="5" rx="2.5" fill="#5A4D52" fill-opacity="0.6"/>
          <rect x="316" y="224" width="34" height="5" rx="2.5" fill="#5A4D52" fill-opacity="0.6"/>
          <rect x="378" y="224" width="34" height="5" rx="2.5" fill="#5A4D52" fill-opacity="0.6"/>
        </svg>`,
    },
    {
      id: "trivia",
      order: 5,
      title: "トリビアラボ（雑学チャレンジ）",
      subtitle: "全2,000問・6言語対応の無料4択雑学クイズ",
      url: "https://trivia.hisator-notebook.com/",
      domain: "trivia.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/Trivia",
      category: "explore",
      categoryLabel: "クイズ・地図",
      ecosystem: "hisator",
      updatedAt: "2026-12-02",
      createdAt: "2026-11-28",
      swatch: "#D4A115",
      summary:
        "生き物・天文・地理・植物・音楽・歴史・科学・食と生活・言葉と文化・からだの10ジャンル・全2,000問の無料4択雑学クイズ。挿絵と詳しい解説付き、6言語に対応。",
      details:
        "1回5問ずつテンポよく遊べる登録不要の雑学クイズWebアプリ。1,915問に515種の挿絵を備え、日本語・英語・簡体字・繁体字・韓国語・スペイン語の6言語で問題文から解説・ヒントまで切り替えて楽しめます。",
      metrics: ["全2,000問・10ジャンル", "6言語対応", "515種の挿絵付き"],
      features: [
        "生き物・天文・地理・植物・音楽・歴史・科学・食と生活・言葉と文化・からだ（各200問）",
        "日本語・English・简体中文・繁體中文・한국어・Español の全6言語を完全翻訳",
        "1,915問・515種の挿絵付きで、解答後に詳しい解説・参考文献を確認可能",
        "成績・復習リストは言語を切り替えても共通保持、?lang= パラメータで共有対応",
      ],
      tags: [
        "トリビアラボ",
        "雑学",
        "クイズ",
        "Trivia",
        "ひらめきラボ",
        "4択",
        "生き物",
        "天文",
        "歴史",
        "科学",
        "多言語",
        "ゲーム",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="トリビアラボ 雑学チャレンジのプレビュー">
          <rect width="480" height="300" fill="#F7F6F2"/>
          <!-- Hard-shadow crisp card inspired by Trivia's actual style -->
          <rect x="46" y="34" width="392" height="236" rx="14" fill="#24231F"/>
          <rect x="42" y="30" width="392" height="236" rx="14" fill="#FFFFFF" stroke="#24231F" stroke-width="2"/>
          <!-- Header bar -->
          <rect x="62" y="48" width="96" height="22" rx="11" fill="#FFDA4D" stroke="#24231F" stroke-width="1.5"/>
          <rect x="78" y="56" width="64" height="6" rx="3" fill="#24231F"/>
          <rect x="336" y="48" width="76" height="22" rx="11" fill="#F7F3E6" stroke="#DDD9CE"/>
          <rect x="352" y="56" width="44" height="6" rx="3" fill="#65625A"/>
          <!-- Question panel -->
          <rect x="62" y="84" width="350" height="58" rx="10" fill="#FFF7D6" stroke="#24231F" stroke-width="1.5"/>
          <circle cx="94" cy="113" r="16" fill="#FFFFFF" stroke="#24231F" stroke-width="1.5"/>
          <text x="94" y="119" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="16" fill="#24231F">Q</text>
          <rect x="122" y="100" width="246" height="9" rx="4" fill="#24231F"/>
          <rect x="122" y="117" width="186" height="8" rx="4" fill="#65625A" fill-opacity="0.7"/>
          <!-- 4 quiz options -->
          <rect x="62" y="156" width="168" height="40" rx="9" fill="#FFFFFF" stroke="#24231F" stroke-width="1.5"/>
          <rect x="244" y="156" width="168" height="40" rx="9" fill="#ECFDF3" stroke="#1E8E5A" stroke-width="2"/>
          <rect x="62" y="206" width="168" height="40" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <rect x="244" y="206" width="168" height="40" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <circle cx="82" cy="176" r="9" fill="#F7F3E6"/>
          <circle cx="264" cy="176" r="9" fill="#1E8E5A"/>
          <path d="M260 176 L263 179 L269 173" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="82" cy="226" r="9" fill="#F7F3E6"/>
          <circle cx="264" cy="226" r="9" fill="#F7F3E6"/>
          <rect x="100" y="172" width="102" height="8" rx="4" fill="#24231F" fill-opacity="0.72"/>
          <rect x="282" y="172" width="106" height="8" rx="4" fill="#1E8E5A"/>
          <rect x="100" y="222" width="92" height="8" rx="4" fill="#65625A" fill-opacity="0.5"/>
          <rect x="282" y="222" width="98" height="8" rx="4" fill="#65625A" fill-opacity="0.5"/>
        </svg>`,
    },
    {
      id: "matching",
      order: 6,
      title: "出会いレーダー",
      subtitle: "近くの出会いイベントを半径で探す地図アプリ",
      url: "https://matching.hisator-notebook.com/",
      domain: "matching.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/matching",
      category: "explore",
      categoryLabel: "クイズ・地図",
      ecosystem: "hisator",
      updatedAt: "2026-12-02",
      createdAt: "2026-12-02",
      swatch: "#E45A76",
      summary:
        "現在地や指定した駅名・地図タップ地点から半径1〜100km以内の街コン・婚活パーティー・趣味コンを、地図と一覧で連動検索できる無料Webアプリ。",
      details:
        "半径スライダーとワンタップ距離切替（3 / 5 / 10 / 30 / 50km）で地図上に検索範囲を表示。近い順の番号付きピンと一覧カードが連動し、カテゴリ・日程・料金ソートや条件付きURL共有にも対応しています。",
      metrics: ["半径1〜100km検索", "地図×一覧連動", "条件URL共有"],
      features: [
        "現在地・地名/駅名検索（Nominatim）・地図タップの3通りで中心地点を指定",
        "1〜100km スライダー＆ワンタップ切替、地図上に検索範囲の円を描画",
        "近い順の番号付きピンと一覧カードが双方向連動（Leaflet + OpenStreetMap）",
        "カテゴリ・日程（7日/30日/土日）・並び順（近い順・開催日・女性料金順）で絞り込み",
      ],
      tags: [
        "出会いレーダー",
        "matching",
        "街コン",
        "婚活",
        "趣味コン",
        "イベント",
        "地図",
        "半径検索",
        "現在地",
        "Leaflet",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="出会いレーダーのプレビュー">
          <rect width="480" height="300" fill="#F7F6F2"/>
          <rect x="30" y="26" width="424" height="252" rx="14" fill="#24231F"/>
          <rect x="26" y="22" width="424" height="252" rx="14" fill="#FFFFFF" stroke="#24231F" stroke-width="2"/>
          <!-- Left radar map -->
          <rect x="40" y="36" width="238" height="224" rx="10" fill="#F4F6F0" stroke="#DDD9CE"/>
          <!-- Subtle map roads -->
          <path d="M40 112 L278 96 M40 186 L278 202 M118 36 L132 260 M214 36 L196 260" stroke="#E4E2D8" stroke-width="3" fill="none"/>
          <!-- Concentric search radius -->
          <circle cx="158" cy="148" r="82" fill="#FF7A93" fill-opacity="0.11" stroke="#FF7A93" stroke-width="1.8" stroke-dasharray="5 4"/>
          <circle cx="158" cy="148" r="46" fill="#FF7A93" fill-opacity="0.10" stroke="#FF7A93" stroke-width="1.2" stroke-opacity="0.55"/>
          <circle cx="158" cy="148" r="6" fill="#1C56B5" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Numbered pins -->
          <circle cx="188" cy="116" r="11" fill="#FF7A93" stroke="#24231F" stroke-width="1.5"/>
          <text x="188" y="120" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">1</text>
          <circle cx="122" cy="134" r="11" fill="#FF7A93" stroke="#24231F" stroke-width="1.5"/>
          <text x="122" y="138" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">2</text>
          <circle cx="182" cy="186" r="11" fill="#FFDA4D" stroke="#24231F" stroke-width="1.5"/>
          <text x="182" y="190" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">3</text>
          <!-- Right event cards -->
          <rect x="292" y="38" width="144" height="22" rx="11" fill="#FFEEF1" stroke="#FF7A93"/>
          <rect x="308" y="46" width="84" height="6" rx="3" fill="#24231F"/>
          <rect x="292" y="72" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#24231F" stroke-width="1.5"/>
          <rect x="304" y="84" width="38" height="12" rx="6" fill="#FF7A93"/>
          <rect x="304" y="103" width="108" height="7" rx="3.5" fill="#24231F" fill-opacity="0.8"/>
          <rect x="292" y="136" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <rect x="304" y="148" width="46" height="12" rx="6" fill="#F7F3E6"/>
          <rect x="304" y="167" width="98" height="7" rx="3.5" fill="#65625A" fill-opacity="0.7"/>
          <rect x="292" y="200" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <rect x="304" y="212" width="42" height="12" rx="6" fill="#F7F3E6"/>
          <rect x="304" y="231" width="112" height="7" rx="3.5" fill="#65625A" fill-opacity="0.6"/>
        </svg>`,
    },
    {
      id: "english-words",
      order: 7,
      title: "入試英単語",
      subtitle: "大学入試向け英単語・熟語・群動詞 11,009件",
      url: "https://pg-darksan.github.io/English-words/",
      domain: "pg-darksan.github.io/English-words",
      repo: "https://github.com/PG-Darksan/English-words",
      category: "learning",
      categoryLabel: "学習・図鑑",
      ecosystem: "github-pages",
      updatedAt: "2026-11-28",
      createdAt: "2026-11-28",
      swatch: "#076F5D",
      summary:
        "大学入試向けの英単語10,000語・熟語509語・群動詞500語（計11,009件）を、学習カード・聞き流し・4択テスト・単語一覧・復習の5画面で学べる静的Webアプリ。",
      details:
        "基礎・標準・発展・難関の4レベルに整理された計11,009件の語彙を収録。フラッシュカード暗記だけでなく音声聞き流しや4択クイズ、苦手語の集中復習までブラウザ単体で軽快に動作します。",
      metrics: ["計11,009件収録", "基礎〜難関4段階", "聞き流し・4択テスト"],
      features: [
        "英単語 10,000語・熟語 509語・群動詞 500語の合計 11,009件を収録",
        "基礎（2,119）・標準（2,748）・発展（2,986）・難関（3,156）の4段階レベル分類",
        "学習カード・聞き流し・4択テスト・単語一覧・復習の5画面構成",
        "インストールや会員登録不要で、スマホ・PC からすぐに学習開始",
      ],
      tags: [
        "入試英単語",
        "English-words",
        "英語",
        "英単語",
        "熟語",
        "群動詞",
        "大学入試",
        "受験",
        "聞き流し",
        "フラッシュカード",
        "テスト",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="入試英単語のプレビュー">
          <rect width="480" height="300" fill="#F5F7FA"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#DCE3EC" stroke-width="1.5"/>
          <!-- Top mode tabs -->
          <rect x="44" y="38" width="66" height="24" rx="12" fill="#076F5D"/>
          <rect x="118" y="38" width="66" height="24" rx="12" fill="#E6F4F1"/>
          <rect x="192" y="38" width="66" height="24" rx="12" fill="#F5F7FA"/>
          <rect x="266" y="38" width="66" height="24" rx="12" fill="#F5F7FA"/>
          <rect x="57" y="47" width="40" height="6" rx="3" fill="#FFFFFF"/>
          <rect x="131" y="47" width="40" height="6" rx="3" fill="#076F5D"/>
          <!-- Central flashcard -->
          <rect x="58" y="78" width="364" height="148" rx="14" fill="#F8FAFC" stroke="#B7DFD6" stroke-width="1.6"/>
          <rect x="78" y="96" width="52" height="18" rx="9" fill="#E6F4F1"/>
          <rect x="90" y="102" width="28" height="6" rx="3" fill="#076F5D"/>
          <text x="240" y="144" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="26" fill="#18263B" letter-spacing="0.5">ubiquitous</text>
          <rect x="166" y="160" width="148" height="10" rx="5" fill="#FEF08A"/>
          <rect x="180" y="162" width="120" height="6" rx="3" fill="#18263B" fill-opacity="0.72"/>
          <!-- Audio waveform bars -->
          <g fill="#076F5D" fill-opacity="0.65">
            <rect x="186" y="192" width="4" height="10" rx="2"/>
            <rect x="196" y="186" width="4" height="22" rx="2"/>
            <rect x="206" y="182" width="4" height="30" rx="2"/>
            <rect x="216" y="189" width="4" height="16" rx="2"/>
            <rect x="226" y="184" width="4" height="26" rx="2"/>
            <rect x="236" y="180" width="4" height="34" rx="2"/>
            <rect x="246" y="186" width="4" height="22" rx="2"/>
            <rect x="256" y="183" width="4" height="28" rx="2"/>
            <rect x="266" y="189" width="4" height="16" rx="2"/>
            <rect x="276" y="185" width="4" height="24" rx="2"/>
            <rect x="286" y="192" width="4" height="10" rx="2"/>
          </g>
          <!-- Bottom controls -->
          <rect x="96" y="238" width="84" height="24" rx="7" fill="#F1F5F9" stroke="#DCE3EC"/>
          <rect x="192" y="238" width="96" height="24" rx="7" fill="#076F5D"/>
          <rect x="300" y="238" width="84" height="24" rx="7" fill="#F1F5F9" stroke="#DCE3EC"/>
        </svg>`,
    },
    {
      id: "nearby-companies",
      order: 8,
      title: "周辺企業マップ",
      subtitle: "現在地から近くの企業・オフィス・本社を検索",
      url: "https://pg-darksan.github.io/nearby-companies/",
      domain: "pg-darksan.github.io/nearby-companies",
      repo: "https://github.com/PG-Darksan/nearby-companies",
      category: "explore",
      categoryLabel: "クイズ・地図",
      ecosystem: "github-pages",
      updatedAt: "2026-11-20",
      createdAt: "2026-11-20",
      swatch: "#2563EB",
      summary:
        "現在地や駅名から周辺の企業・オフィス・上場企業本社・工場を地図とリストで素早く検索できるWebアプリ。業種フィルタ・距離順ソート・13桁法人番号表示・CSV出力対応。",
      details:
        "OpenStreetMap（Photon API）と日本語版 Wikipedia / Wikidata をAPIキー不要で自動統合。現在地からワンタップで距離と徒歩分数目安を算出し、500m〜5km の範囲切替や業種フィルタ、CSVエクスポートを行えます。",
      metrics: ["OSM＋Wikidata統合", "13桁法人番号対応", "CSV出力・業種絞込"],
      features: [
        "Geolocation API による現在地ワンタップ検索と、駅名・住所・地図中心での再検索",
        "OpenStreetMap と Wikipedia / Wikidata を統合し、上場企業本社・法人番号・設立年も表示",
        "一般企業・IT/専門・製造/工場・金融/不動産/士業・オフィスビルの業種フィルタ",
        "500m〜5km の検索半径切替・距離順ソート・検索結果の CSV ダウンロード対応",
      ],
      tags: [
        "周辺企業マップ",
        "nearby-companies",
        "企業",
        "オフィス",
        "本社",
        "法人番号",
        "地図",
        "現在地",
        "就活",
        "営業",
        "CSV",
        "OpenStreetMap",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="周辺企業マップのプレビュー">
          <rect width="480" height="300" fill="#F8FAFC"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
          <!-- Left list pane -->
          <rect x="26" y="22" width="166" height="256" rx="12" fill="#F8FAFC"/>
          <rect x="180" y="22" width="12" height="256" fill="#F8FAFC"/>
          <line x1="192" y1="22" x2="192" y2="278" stroke="#E2E8F0"/>
          <rect x="40" y="38" width="138" height="26" rx="7" fill="#FFFFFF" stroke="#CBD5E1"/>
          <rect x="52" y="48" width="76" height="6" rx="3" fill="#94A3B8"/>
          <!-- Company cards in list -->
          <rect x="40" y="76" width="138" height="54" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
          <circle cx="54" cy="92" r="5" fill="#2563EB"/>
          <rect x="66" y="88" width="88" height="7" rx="3.5" fill="#0F172A"/>
          <rect x="50" y="106" width="110" height="5" rx="2.5" fill="#475569" fill-opacity="0.6"/>
          <rect x="50" y="116" width="64" height="5" rx="2.5" fill="#2563EB" fill-opacity="0.6"/>
          <rect x="40" y="140" width="138" height="54" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
          <circle cx="54" cy="156" r="5" fill="#059669"/>
          <rect x="66" y="152" width="80" height="7" rx="3.5" fill="#0F172A" fill-opacity="0.8"/>
          <rect x="50" y="170" width="104" height="5" rx="2.5" fill="#64748B" fill-opacity="0.5"/>
          <rect x="40" y="204" width="138" height="54" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
          <circle cx="54" cy="220" r="5" fill="#EA580C"/>
          <rect x="66" y="216" width="92" height="7" rx="3.5" fill="#0F172A" fill-opacity="0.8"/>
          <rect x="50" y="234" width="96" height="5" rx="2.5" fill="#64748B" fill-opacity="0.5"/>
          <!-- Right map pane -->
          <rect x="204" y="36" width="236" height="228" rx="10" fill="#EEF4FA" stroke="#E2E8F0"/>
          <!-- City blocks -->
          <rect x="220" y="54" width="54" height="36" rx="4" fill="#E2EBF3"/>
          <rect x="288" y="54" width="68" height="36" rx="4" fill="#E2EBF3"/>
          <rect x="370" y="54" width="54" height="46" rx="4" fill="#E2EBF3"/>
          <rect x="220" y="106" width="64" height="48" rx="4" fill="#E2EBF3"/>
          <rect x="300" y="112" width="58" height="42" rx="4" fill="#E2EBF3"/>
          <rect x="372" y="116" width="52" height="58" rx="4" fill="#E2EBF3"/>
          <rect x="224" y="172" width="72" height="46" rx="4" fill="#E2EBF3"/>
          <rect x="310" y="182" width="62" height="54" rx="4" fill="#E2EBF3"/>
          <!-- Search circle & markers -->
          <circle cx="322" cy="150" r="76" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-opacity="0.35" stroke-width="1.5"/>
          <circle cx="322" cy="150" r="7" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
          <circle cx="268" cy="116" r="8" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="356" cy="108" r="8" fill="#059669" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="378" cy="178" r="8" fill="#EA580C" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="282" cy="196" r="8" fill="#475569" stroke="#FFFFFF" stroke-width="2"/>
        </svg>`,
    },
    {
      id: "gushihyuuma",
      order: 9,
      title: "人権講演家 具志アンデルソン飛雄馬 公式サイト",
      subtitle: "公式ホームページ制作実績（多ページ構成）",
      url: "https://jinken-gushi.com/",
      domain: "jinken-gushi.com",
      repo: "https://github.com/PG-Darksan/gushihyuuma",
      category: "official",
      categoryLabel: "制作実績",
      ecosystem: "client",
      updatedAt: "2026-11-25",
      createdAt: "2026-04-17",
      swatch: "#C2693A",
      summary:
        "全国累計1,300回以上の人権講演実績を持つ具志アンデルソン飛雄馬氏の公式ホームページ。プロフィール・実績・動画・ギャラリー・講演依頼フォームを備えた多ページサイト。",
      details:
        "温かみのあるクリーム紙面とテラコッタ・ティールの配色で構成した公式ホームページ制作実績。学校・企業・行政・自治体からの講演依頼導線を整理し、構造化データ・OGP・サイトマップ等のSEO対策まで丁寧に実装しています。",
      metrics: ["公式HP制作実績", "全9ページ構成", "SEO・依頼フォーム"],
      features: [
        "ホーム・プロフィール・講演実績・動画・ギャラリー・参加者の声・メディア掲載・依頼フォームの多ページ設計",
        "クリーム（#FAF6F1）× テラコッタ（#C2693A）× ティール（#2D7A6F）の温かみあるエディトリアルデザイン",
        "canonical / OGP / Twitter Card / sitemap.xml / robots.txt などのSEO基礎実装",
        "独自ドメイン（jinken-gushi.com）での運用と講演問い合わせフロー構築",
      ],
      tags: [
        "具志アンデルソン飛雄馬",
        "gushihyuuma",
        "jinken-gushi",
        "人権講演",
        "多文化共生",
        "公式サイト",
        "HP制作",
        "クライアント",
        "制作実績",
        "ポートフォリオ",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人権講演家 具志アンデルソン飛雄馬 公式サイトのプレビュー">
          <rect width="480" height="300" fill="#FAF6F1"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E9DFD3" stroke-width="1.5"/>
          <!-- Warm editorial header -->
          <rect x="26" y="22" width="428" height="38" rx="12" fill="#FAF6F1"/>
          <rect x="26" y="48" width="428" height="12" fill="#FAF6F1"/>
          <circle cx="52" cy="41" r="10" fill="#C2693A"/>
          <rect x="70" y="38" width="66" height="6" rx="3" fill="#2A2A2A"/>
          <rect x="276" y="38" width="32" height="5" rx="2.5" fill="#6B6B6B" fill-opacity="0.6"/>
          <rect x="318" y="38" width="32" height="5" rx="2.5" fill="#6B6B6B" fill-opacity="0.6"/>
          <rect x="360" y="38" width="32" height="5" rx="2.5" fill="#6B6B6B" fill-opacity="0.6"/>
          <rect x="400" y="33" width="38" height="16" rx="8" fill="#C2693A"/>
          <!-- Hero editorial split -->
          <rect x="48" y="84" width="78" height="6" rx="3" fill="#2D7A6F"/>
          <rect x="48" y="102" width="182" height="15" rx="4" fill="#2A2A2A"/>
          <rect x="48" y="124" width="150" height="15" rx="4" fill="#C2693A"/>
          <rect x="48" y="152" width="176" height="7" rx="3.5" fill="#6B6B6B" fill-opacity="0.55"/>
          <rect x="48" y="166" width="154" height="7" rx="3.5" fill="#6B6B6B" fill-opacity="0.45"/>
          <rect x="48" y="192" width="84" height="26" rx="13" fill="#C2693A"/>
          <rect x="140" y="192" width="76" height="26" rx="13" fill="#FAF6F1" stroke="#D5C8B8"/>
          <!-- Right warm portrait frame composition -->
          <rect x="266" y="76" width="166" height="180" rx="12" fill="#F0EAE0"/>
          <path d="M266 226 C306 198, 366 196, 432 218 L432 256 L266 256 Z" fill="#C2693A" fill-opacity="0.18"/>
          <circle cx="349" cy="134" r="28" fill="#C2693A" fill-opacity="0.28"/>
          <path d="M305 218 C305 184, 326 172, 349 172 C372 172, 393 184, 393 218 Z" fill="#2D7A6F" fill-opacity="0.32"/>
          <!-- Stat ribbon -->
          <rect x="48" y="232" width="180" height="24" rx="6" fill="#FAF6F1" stroke="#E9DFD3"/>
          <rect x="60" y="241" width="44" height="6" rx="3" fill="#C2693A"/>
          <rect x="116" y="241" width="96" height="6" rx="3" fill="#6B6B6B" fill-opacity="0.5"/>
        </svg>`,
    },
  ],

  extensions: [
    {
      title: "マウスジェスチャー・タブ操作",
      tag: "Chrome / Edge / Firefox",
      description:
        "右ドラッグのマウスジェスチャーでタブ切替・閉じる・戻る/進むなどのブラウザ操作を直感的に高速化する拡張機能。",
      url: "https://hisator-notebook.com/extensions.html#mouse-gesture",
      repo: "https://github.com/PG-Darksan/mouse-gesture-tab",
    },
    {
      title: "動画再生速度変更 (Tempo)",
      tag: "Chrome / Edge / Firefox",
      description:
        "YouTube や各種Web動画の再生速度を自在に調整できる軽量な動画スピードコントローラー拡張機能。",
      url: "https://hisator-notebook.com/extensions.html#tempo-speed",
      repo: "https://github.com/PG-Darksan/tempo-video-playback-speed",
    },
    {
      title: "Side Memo（サイドメモ）",
      tag: "Chrome / Edge / Firefox",
      description:
        "Webページを閲覧しながらブラウザのサイドパネルにそのままメモを書き留められる拡張機能。",
      url: "https://hisator-notebook.com/extensions.html",
      repo: null,
    },
  ],
};
