/**
 * Darksan Works — 公開Webサイト（既知16件＋GitHub自動取得）＆ ブラウザ拡張機能（3件）
 * 新しく GitHub Pages で公開したリポジトリは、このファイルを編集しなくても自動的に検出・表示されます。
 */

window.PORTAL_DATA = {
  githubUser: "PG-Darksan",

  // 自動取得時に除外するリポジトリ（このポータル自身・旧版・StudyLab統合済み・閲覧認証/noindex）
  excludedRepos: [
    "PG-Darksan.github.io",
    "Kamispec",
    "English-words",
    "gunpla-recognition-report",
  ],

  websites: [
    {
      id: "hisator-notebook",
      repoName: "HisatorNotebook",
      title: "HisatorNotebook",
      subtitle: "Windows / Android 統合ノートアプリ公式",
      url: "https://hisator-notebook.com/",
      domain: "hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/HisatorNotebook",
      badge: "公式",
      updatedAt: "2026-12-03",
      createdAt: "2026-08-03",
      swatch: "#2C6584",
      summary:
        "ノート・マインドマップ・PDF・動画編集を統合した Windows / Android アプリ公式サイト。",
      details:
        "HisatorNotebook のダウンロード案内・機能紹介・料金・AI連携（Gemini / ChatGPT / Claude・3大 AI CLI）・ブラウザ拡張機能ページを備えた公式サイトです。9言語に対応しています。",
      metrics: ["Win / Android", "9言語"],
      features: [
        "Windows / Android 版ダウンロード案内・機能紹介",
        "AI 連携（Gemini / ChatGPT / Claude・3大 AI CLI）",
        "日本語を含む 9 言語対応",
        "ブラウザ拡張機能ページ（extensions.html）併設",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HisatorNotebook プレビュー">
          <rect width="480" height="300" fill="#EEF3F8"/>
          <circle cx="96" cy="56" r="110" fill="#5E8CA6" fill-opacity="0.10"/>
          <circle cx="408" cy="248" r="120" fill="#4E8F7C" fill-opacity="0.10"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#CBD9E4" stroke-width="1.5"/>
          <rect x="26" y="22" width="428" height="30" rx="12" fill="#E1EAF3"/>
          <rect x="26" y="40" width="428" height="12" fill="#E1EAF3"/>
          <circle cx="44" cy="37" r="4" fill="#93A7B4"/>
          <circle cx="58" cy="37" r="4" fill="#93A7B4"/>
          <circle cx="72" cy="37" r="4" fill="#93A7B4"/>
          <rect x="148" y="30" width="184" height="14" rx="7" fill="#FFFFFF" stroke="#CBD9E4"/>
          <rect x="46" y="76" width="66" height="8" rx="4" fill="#2C6584" fill-opacity="0.22"/>
          <rect x="46" y="96" width="142" height="14" rx="4" fill="#16232C"/>
          <rect x="46" y="118" width="116" height="14" rx="4" fill="#16232C" fill-opacity="0.82"/>
          <rect x="46" y="146" width="152" height="7" rx="3.5" fill="#5E7787" fill-opacity="0.45"/>
          <rect x="46" y="160" width="132" height="7" rx="3.5" fill="#5E7787" fill-opacity="0.35"/>
          <rect x="46" y="186" width="76" height="26" rx="6" fill="#2C6584"/>
          <rect x="130" y="186" width="66" height="26" rx="6" fill="#EEF3F8" stroke="#CBD9E4"/>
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
        </svg>`,
    },
    {
      id: "studylab",
      repoName: "STEM-Formulas",
      title: "StudyLab",
      subtitle: "中学〜大学入試 全13教科・英単語統合",
      url: "https://study-lab.hisator-notebook.com/",
      domain: "study-lab.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/STEM-Formulas",
      badge: "学習・図鑑",
      updatedAt: "2026-12-03",
      createdAt: "2026-11-28",
      swatch: "#2563EB",
      summary:
        "中学〜大学入試の全13教科を全件図解・要点・演習・英単語11,009語で学ぶ総合学習アプリ。",
      details:
        "数学・理科・英語・国語・中学社会・日本史・世界史・地理・公民・情報Ⅰの全13教科を網羅。1,005項目の専用図解・古典文学史年表・入試英単語11,009語を1つに統合しています。",
      metrics: ["全13教科", "英単語11,009語"],
      features: [
        "中学〜高校の全13教科・1,005項目すべてに専用 Canvas 図解付き",
        "入試英単語・熟語・群動詞 11,009語（学習カード・聞き流し・4択）を統合",
        "古典文学史年表・教科書定番作品の要点・入試対策演習を収録",
        "ログイン不要で自動保存・引き継ぎコード / JSON バックアップ対応",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="StudyLab プレビュー">
          <rect width="480" height="300" fill="#F4F6FA"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#D8E0EC" stroke-width="1.5"/>
          <rect x="26" y="22" width="114" height="256" rx="12" fill="#EEF1F7"/>
          <rect x="128" y="22" width="12" height="256" fill="#EEF1F7"/>
          <line x1="140" y1="22" x2="140" y2="278" stroke="#D8E0EC"/>
          <rect x="40" y="42" width="66" height="10" rx="4" fill="#0F172A"/>
          <rect x="40" y="68" width="84" height="22" rx="6" fill="#2563EB" fill-opacity="0.14"/>
          <rect x="48" y="76" width="52" height="6" rx="3" fill="#2563EB"/>
          <rect x="48" y="104" width="60" height="6" rx="3" fill="#64748B" fill-opacity="0.6"/>
          <rect x="48" y="124" width="48" height="6" rx="3" fill="#64748B" fill-opacity="0.45"/>
          <rect x="48" y="144" width="68" height="6" rx="3" fill="#64748B" fill-opacity="0.45"/>
          <circle cx="48" cy="236" r="5" fill="#2563EB"/>
          <circle cx="64" cy="236" r="5" fill="#0D9488"/>
          <circle cx="80" cy="236" r="5" fill="#D97706"/>
          <circle cx="96" cy="236" r="5" fill="#DC2626"/>
          <circle cx="112" cy="236" r="5" fill="#4F46E5"/>
          <rect x="160" y="40" width="54" height="20" rx="10" fill="#2563EB"/>
          <rect x="220" y="40" width="54" height="20" rx="10" fill="#E6F4F1"/>
          <rect x="280" y="40" width="54" height="20" rx="10" fill="#FEF3C7"/>
          <rect x="340" y="40" width="54" height="20" rx="10" fill="#FCE7F3"/>
          <rect x="160" y="76" width="272" height="178" rx="10" fill="#F7F9FC" stroke="#DCE3EE"/>
          <line x1="184" y1="186" x2="334" y2="186" stroke="#94A3B8" stroke-width="1.4"/>
          <line x1="258" y1="100" x2="258" y2="212" stroke="#94A3B8" stroke-width="1.4"/>
          <path d="M196 112 Q258 238 320 112" fill="none" stroke="#2563EB" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="258" cy="175" r="4.5" fill="#D97706"/>
          <line x1="204" y1="148" x2="314" y2="148" stroke="#0D9488" stroke-width="1.4" stroke-dasharray="4 4"/>
          <rect x="350" y="100" width="66" height="12" rx="4" fill="#0F172A" fill-opacity="0.82"/>
          <rect x="350" y="160" width="66" height="26" rx="6" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-opacity="0.35"/>
          <rect x="350" y="196" width="66" height="26" rx="6" fill="#0D9488" fill-opacity="0.12" stroke="#0D9488" stroke-opacity="0.35"/>
        </svg>`,
    },
    {
      id: "it-lab",
      repoName: "IT-lab",
      title: "IT図鑑",
      subtitle: "IT用語・67資格試験・図解・演習",
      url: "https://it-lab.hisator-notebook.com/",
      domain: "it-lab.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/IT-lab",
      badge: "学習・図鑑",
      updatedAt: "2026-12-03",
      createdAt: "2026-12-01",
      swatch: "#304CCA",
      summary:
        "IT用語2,295語・67資格試験別一覧・図解・実装例・全5,109問の学習Webアプリ。",
      details:
        "IPA国家試験・クラウド・ネットワーク・Linux・Java・Python・AI/データなど全67資格に対応。214図解・836実装例と本試験レベルの実践文章題を備えたオフライン対応学習アプリです。",
      metrics: ["2,295語", "67資格・5,109問"],
      features: [
        "18分野・全2,295語（標準1,919 / 発展376）のIT技術用語辞典",
        "12グループ・67資格試験別の出題範囲リスト",
        "214件の図解（Mermaidソース対応）と 836件の実装例",
        "実践シナリオ文章題519問を含む全5,109問の演習機能",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IT図鑑 プレビュー">
          <rect width="480" height="300" fill="#F5F7FB"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E1E7F0" stroke-width="1.5"/>
          <rect x="26" y="22" width="428" height="40" rx="12" fill="#17213A"/>
          <rect x="26" y="48" width="428" height="14" fill="#17213A"/>
          <rect x="44" y="37" width="76" height="10" rx="4" fill="#FFFFFF"/>
          <rect x="136" y="35" width="160" height="14" rx="7" fill="#FFFFFF" fill-opacity="0.16"/>
          <rect x="378" y="34" width="58" height="16" rx="8" fill="#304CCA"/>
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
          <rect x="278" y="80" width="158" height="84" rx="10" fill="#17213A"/>
          <rect x="292" y="96" width="56" height="6" rx="3" fill="#6E8BFF"/>
          <rect x="292" y="110" width="112" height="6" rx="3" fill="#CBD5E1" fill-opacity="0.75"/>
          <rect x="304" y="124" width="92" height="6" rx="3" fill="#86EFAC" fill-opacity="0.8"/>
          <rect x="278" y="178" width="74" height="36" rx="8" fill="#EEF1FD" stroke="#CCD5F7"/>
          <rect x="362" y="178" width="74" height="36" rx="8" fill="#EAF8F0" stroke="#B4E4C9"/>
          <rect x="278" y="222" width="74" height="36" rx="8" fill="#FFF6E5" stroke="#F3D69B"/>
          <rect x="362" y="222" width="74" height="36" rx="8" fill="#F8FAFD" stroke="#E1E7F0"/>
        </svg>`,
    },
    {
      id: "furusato",
      repoName: "furusato",
      title: "ふるさと図鑑",
      subtitle: "47都道府県 名所・方言・郷土料理・お土産",
      url: "https://furusato.hisator-notebook.com/",
      domain: "furusato.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/furusato",
      badge: "学習・図鑑",
      updatedAt: "2026-12-03",
      createdAt: "2026-12-01",
      swatch: "#A83C54",
      summary:
        "47都道府県の名所・方言・郷土料理・お土産 全3,310件を日本地図でめぐる図鑑。",
      details:
        "8地方色分けのインタラクティブ日本地図から、名所423件・方言1,034件・郷土料理1,368件・お土産485件を探索。八地方の水彩画ギャラリーやテーマ横断検索も備えています。",
      metrics: ["47都道府県", "全3,310件"],
      features: [
        "8地方色分け・ズーム＆ドラッグ対応の日本地図",
        "名所423件（Googleマップ連携）・八地方の水彩画ギャラリー",
        "方言1,034件・郷土料理1,368件・お土産485件を収録",
        "世界遺産・名湯・名城など5テーマ横断探索＆おまかせ旅先",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ふるさと図鑑 プレビュー">
          <rect width="480" height="300" fill="#FDF5F6"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#ECDCE0" stroke-width="1.5"/>
          <rect x="42" y="38" width="234" height="224" rx="10" fill="#FFFAFB" stroke="#ECDCE0"/>
          <path d="M214 58 L244 50 L258 68 L242 84 L222 86 L210 74 Z" fill="#A8D5E2" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M206 94 L224 92 L228 134 L206 138 L198 118 Z" fill="#B5DDB8" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M204 138 L226 136 L224 164 L198 164 Z" fill="#F4D3A4" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M174 136 L204 138 L198 172 L168 172 Z" fill="#F3C1CC" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M148 158 L174 156 L172 188 L146 186 Z" fill="#D4BFE6" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M106 164 L148 160 L146 184 L106 186 Z" fill="#EED79C" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M116 192 L148 190 L146 212 L114 210 Z" fill="#A8DCCB" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M74 188 L104 186 L102 226 L78 230 L70 208 Z" fill="#F4BCA9" stroke="#FFFFFF" stroke-width="2"/>
          <rect x="52" y="50" width="52" height="36" rx="6" fill="#FFFFFF" stroke="#ECDCE0"/>
          <path d="M68 74 L84 62 L90 66 L74 78 Z" fill="#F4BCA9"/>
          <circle cx="162" cy="172" r="7" fill="#A83C54"/>
          <circle cx="162" cy="172" r="3" fill="#FFFFFF"/>
          <rect x="292" y="38" width="146" height="224" rx="10" fill="#FDF5F6" stroke="#ECDCE0"/>
          <rect x="306" y="54" width="56" height="16" rx="8" fill="#FAE8EC"/>
          <rect x="306" y="82" width="102" height="12" rx="4" fill="#2A2024"/>
          <rect x="306" y="136" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
          <rect x="368" y="136" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
          <rect x="306" y="192" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
          <rect x="368" y="192" width="56" height="48" rx="7" fill="#FFFFFF" stroke="#ECDCE0"/>
        </svg>`,
    },
    {
      id: "trivia",
      repoName: "Trivia",
      title: "トリビアラボ",
      subtitle: "全2,000問・6言語対応の無料4択雑学クイズ",
      url: "https://trivia.hisator-notebook.com/",
      domain: "trivia.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/Trivia",
      badge: "クイズ",
      updatedAt: "2026-12-04",
      createdAt: "2026-11-28",
      swatch: "#D4A115",
      summary:
        "10ジャンル・全2,000問の無料4択雑学クイズ。挿絵・解説付き、6言語対応。",
      details:
        "生き物・天文・地理・歴史・科学など10ジャンル各200問を収録。515種の挿絵と解説付きで、日本語・英語・中国語（簡/繁）・韓国語・スペイン語の6言語を切り替えて遊べます。",
      metrics: ["全2,000問", "6言語対応"],
      features: [
        "10ジャンル × 各200問＝全2,000問の4択クイズ",
        "日本語・英語・簡体字・繁体字・韓国語・スペイン語の6言語翻訳",
        "1,915問に515種の挿絵・解答後の詳しい解説付き",
        "成績・復習リストは言語切替後も共通保存",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="トリビアラボ プレビュー">
          <rect width="480" height="300" fill="#F7F6F2"/>
          <rect x="46" y="34" width="392" height="236" rx="14" fill="#24231F"/>
          <rect x="42" y="30" width="392" height="236" rx="14" fill="#FFFFFF" stroke="#24231F" stroke-width="2"/>
          <rect x="62" y="48" width="96" height="22" rx="11" fill="#FFDA4D" stroke="#24231F" stroke-width="1.5"/>
          <rect x="336" y="48" width="76" height="22" rx="11" fill="#F7F3E6" stroke="#DDD9CE"/>
          <rect x="62" y="84" width="350" height="58" rx="10" fill="#FFF7D6" stroke="#24231F" stroke-width="1.5"/>
          <circle cx="94" cy="113" r="16" fill="#FFFFFF" stroke="#24231F" stroke-width="1.5"/>
          <text x="94" y="119" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="16" fill="#24231F">Q</text>
          <rect x="122" y="100" width="246" height="9" rx="4" fill="#24231F"/>
          <rect x="122" y="117" width="186" height="8" rx="4" fill="#65625A" fill-opacity="0.7"/>
          <rect x="62" y="156" width="168" height="40" rx="9" fill="#FFFFFF" stroke="#24231F" stroke-width="1.5"/>
          <rect x="244" y="156" width="168" height="40" rx="9" fill="#ECFDF3" stroke="#1E8E5A" stroke-width="2"/>
          <rect x="62" y="206" width="168" height="40" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <rect x="244" y="206" width="168" height="40" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <circle cx="264" cy="176" r="9" fill="#1E8E5A"/>
          <path d="M260 176 L263 179 L269 173" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
    },
    {
      id: "matching",
      repoName: "matching",
      title: "出会いレーダー",
      subtitle: "近くの出会いイベントを半径で探す",
      url: "https://matching.hisator-notebook.com/",
      domain: "matching.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/matching",
      badge: "地図",
      updatedAt: "2026-12-05",
      createdAt: "2026-12-02",
      swatch: "#E45A76",
      summary:
        "現在地や駅名から半径1〜100kmの街コン・婚活イベントを地図と一覧で検索。",
      details:
        "現在地・駅名・地図タップから半径1〜100km以内の出会いイベントを検索できる無料Webアプリ。番号付きピンと一覧カードが連動し、カテゴリ・日程・料金順で絞り込めます。",
      metrics: ["半径1〜100km", "地図×一覧"],
      features: [
        "現在地・地名/駅名検索・地図タップの3通りで中心地点を指定",
        "1〜100km スライダー＆ワンタップ距離切替・範囲円の地図描画",
        "近い順の番号付きピンと一覧カードの双方向連動",
        "カテゴリ・日程・並び順フィルタと条件URL共有",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="出会いレーダー プレビュー">
          <rect width="480" height="300" fill="#F7F6F2"/>
          <rect x="30" y="26" width="424" height="252" rx="14" fill="#24231F"/>
          <rect x="26" y="22" width="424" height="252" rx="14" fill="#FFFFFF" stroke="#24231F" stroke-width="2"/>
          <rect x="40" y="36" width="238" height="224" rx="10" fill="#F4F6F0" stroke="#DDD9CE"/>
          <path d="M40 112 L278 96 M40 186 L278 202 M118 36 L132 260 M214 36 L196 260" stroke="#E4E2D8" stroke-width="3" fill="none"/>
          <circle cx="158" cy="148" r="82" fill="#FF7A93" fill-opacity="0.12" stroke="#FF7A93" stroke-width="1.8" stroke-dasharray="5 4"/>
          <circle cx="158" cy="148" r="46" fill="#FF7A93" fill-opacity="0.10" stroke="#FF7A93" stroke-width="1.2" stroke-opacity="0.55"/>
          <circle cx="158" cy="148" r="6" fill="#1C56B5" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="188" cy="116" r="11" fill="#FF7A93" stroke="#24231F" stroke-width="1.5"/>
          <text x="188" y="120" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">1</text>
          <circle cx="122" cy="134" r="11" fill="#FF7A93" stroke="#24231F" stroke-width="1.5"/>
          <text x="122" y="138" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">2</text>
          <circle cx="182" cy="186" r="11" fill="#FFDA4D" stroke="#24231F" stroke-width="1.5"/>
          <text x="182" y="190" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">3</text>
          <rect x="292" y="38" width="144" height="22" rx="11" fill="#FFEEF1" stroke="#FF7A93"/>
          <rect x="292" y="72" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#24231F" stroke-width="1.5"/>
          <rect x="304" y="84" width="38" height="12" rx="6" fill="#FF7A93"/>
          <rect x="304" y="103" width="108" height="7" rx="3.5" fill="#24231F" fill-opacity="0.8"/>
          <rect x="292" y="136" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <rect x="292" y="200" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
        </svg>`,
    },
    {
      id: "volunteer",
      repoName: "volunteer",
      title: "ボランティアレーダー",
      subtitle: "近くのボランティア開催地を半径で探す",
      url: "https://pg-darksan.github.io/volunteer/",
      domain: "pg-darksan.github.io/volunteer",
      repo: "https://github.com/PG-Darksan/volunteer",
      badge: "地図",
      updatedAt: "2026-12-05",
      createdAt: "2026-12-04",
      swatch: "#149E6C",
      summary:
        "現在地や指定地点から半径◯km以内のボランティア開催地を地図と一覧でまとめて検索。",
      details:
        "環境・清掃、子ども・教育、福祉、地域、スポーツ、災害支援、動物愛護などのボランティア募集を複数情報源からまとめて地図と一覧で探せる登録不要・無料のWebアプリです。",
      metrics: ["半径検索", "地図×一覧"],
      features: [
        "現在地・駅名・地図タップから半径指定で近くのボランティアを検索",
        "環境・教育・福祉・災害支援・動物愛護など分野別に絞り込み",
        "地図の番号付きピンと一覧カードが双方向連動",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ボランティアレーダー プレビュー">
          <rect width="480" height="300" fill="#F7F6F2"/>
          <rect x="30" y="26" width="424" height="252" rx="14" fill="#24231F"/>
          <rect x="26" y="22" width="424" height="252" rx="14" fill="#FFFFFF" stroke="#24231F" stroke-width="2"/>
          <rect x="40" y="36" width="238" height="224" rx="10" fill="#EEF7F1" stroke="#DDD9CE"/>
          <path d="M40 116 L278 100 M40 192 L278 206 M120 36 L134 260 M216 36 L200 260" stroke="#DCE9DF" stroke-width="3" fill="none"/>
          <circle cx="158" cy="148" r="82" fill="#38D399" fill-opacity="0.16" stroke="#149E6C" stroke-width="1.8" stroke-dasharray="5 4"/>
          <circle cx="158" cy="148" r="46" fill="#38D399" fill-opacity="0.14" stroke="#149E6C" stroke-width="1.2" stroke-opacity="0.55"/>
          <circle cx="158" cy="148" r="6" fill="#1C56B5" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="192" cy="114" r="11" fill="#38D399" stroke="#24231F" stroke-width="1.5"/>
          <text x="192" y="118" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">1</text>
          <circle cx="118" cy="140" r="11" fill="#38D399" stroke="#24231F" stroke-width="1.5"/>
          <text x="118" y="144" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">2</text>
          <circle cx="176" cy="190" r="11" fill="#A7F3D0" stroke="#24231F" stroke-width="1.5"/>
          <text x="176" y="194" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#24231F">3</text>
          <rect x="292" y="38" width="144" height="22" rx="11" fill="#E6F9F0" stroke="#149E6C"/>
          <rect x="292" y="72" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#24231F" stroke-width="1.5"/>
          <rect x="304" y="84" width="44" height="12" rx="6" fill="#38D399"/>
          <rect x="304" y="103" width="108" height="7" rx="3.5" fill="#24231F" fill-opacity="0.8"/>
          <rect x="292" y="136" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
          <rect x="292" y="200" width="144" height="54" rx="9" fill="#FFFFFF" stroke="#DDD9CE" stroke-width="1.5"/>
        </svg>`,
    },
    {
      id: "myth-bible",
      repoName: "myth-bible",
      title: "神話と聖書の書庫",
      subtitle: "聖書・世界神話 全30篇の要約事典",
      url: "https://myth-bible.hisator-notebook.com/",
      domain: "myth-bible.hisator-notebook.com",
      repo: "https://github.com/PG-Darksan/myth-bible",
      badge: "学習・図鑑",
      updatedAt: "2026-12-05",
      createdAt: "2026-12-04",
      swatch: "#9A7638",
      summary:
        "旧約・新約聖書とギリシャ・北欧・エジプト・日本など世界神話30篇の要約事典。",
      details:
        "旧約・新約聖書やギリシャ・北欧・エジプト・メソポタミア・ケルト・日本神話まで全30篇を30秒要点と章立て要約で解説。人物辞典・クロス比較・年表・教養クイズも収録しています。",
      metrics: ["全30篇収録", "人物辞典・クイズ"],
      features: [
        "旧約・新約聖書および世界各地の神話 全30篇を30秒要点＆章立て要約",
        "登場人物辞典・神話同士のクロス比較・時系列タイムライン",
        "理解を深める教養クイズ機能付き",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="神話と聖書の書庫 プレビュー">
          <rect width="480" height="300" fill="#F8F4EB"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FDFBF6" stroke="#DFD4C0" stroke-width="1.5"/>
          <!-- Open manuscript book spread -->
          <rect x="44" y="42" width="186" height="216" rx="8" fill="#FFFFFF" stroke="#E2D6C1"/>
          <rect x="250" y="42" width="186" height="216" rx="8" fill="#FFFFFF" stroke="#E2D6C1"/>
          <line x1="240" y1="42" x2="240" y2="258" stroke="#9A7638" stroke-opacity="0.35" stroke-width="2"/>
          <!-- Left classical arch illustration -->
          <path d="M88 186 V112 A49 49 0 0 1 186 112 V186 Z" fill="#F8F4EB" stroke="#9A7638" stroke-width="1.8"/>
          <circle cx="137" cy="118" r="20" fill="#9A7638" fill-opacity="0.22" stroke="#9A7638" stroke-width="1.4"/>
          <path d="M137 90 V146 M109 118 H165" stroke="#9A7638" stroke-width="1.2" stroke-opacity="0.65"/>
          <rect x="74" y="206" width="126" height="9" rx="4" fill="#1F1B17" fill-opacity="0.82"/>
          <rect x="92" y="224" width="90" height="6" rx="3" fill="#7C7165" fill-opacity="0.5"/>
          <!-- Right chapter lines & gold badge -->
          <rect x="268" y="62" width="62" height="16" rx="8" fill="#F0E9DA" stroke="#9A7638" stroke-opacity="0.4"/>
          <rect x="268" y="92" width="142" height="11" rx="4" fill="#1F1B17"/>
          <rect x="268" y="114" width="150" height="6" rx="3" fill="#7C7165" fill-opacity="0.55"/>
          <rect x="268" y="128" width="136" height="6" rx="3" fill="#7C7165" fill-opacity="0.45"/>
          <rect x="268" y="142" width="144" height="6" rx="3" fill="#7C7165" fill-opacity="0.45"/>
          <rect x="268" y="170" width="150" height="32" rx="7" fill="#F8F4EB" stroke="#DFD4C0"/>
          <rect x="268" y="210" width="150" height="32" rx="7" fill="#F8F4EB" stroke="#DFD4C0"/>
        </svg>`,
    },
    {
      id: "company-history",
      repoName: "company-history",
      title: "企業歴史図鑑",
      subtitle: "日本・世界の有名企業・老舗企業32社の沿革",
      url: "https://pg-darksan.github.io/company-history/",
      domain: "pg-darksan.github.io/company-history",
      repo: "https://github.com/PG-Darksan/company-history",
      badge: "学習・図鑑",
      updatedAt: "2026-12-05",
      createdAt: "2026-12-04",
      swatch: "#17325C",
      summary:
        "金剛組・任天堂・トヨタから Apple・NVIDIA まで日米欧32社の創業背景と沿革年表。",
      details:
        "西暦578年の世界最古企業・金剛組から最新テック企業まで、日本16社・世界16社の創業背景・社名の由来・沿革年表・公式YouTube映像・4択クイズをまとめたアーカイブサイトです。",
      metrics: ["日本16＋世界16社", "年表・クイズ"],
      features: [
        "日本16社・世界16社の計32社を創業年・業界別にアーカイブ",
        "社名の由来・転換点・沿革年表・公式YouTube埋め込み映像",
        "企業史の知識を試せる4択クイズ付き",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="企業歴史図鑑 プレビュー">
          <rect width="480" height="300" fill="#F7F3EB"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E0D8C8" stroke-width="1.5"/>
          <!-- Deep indigo archive header -->
          <rect x="26" y="22" width="428" height="44" rx="12" fill="#17325C"/>
          <rect x="26" y="52" width="428" height="14" fill="#17325C"/>
          <rect x="46" y="38" width="96" height="10" rx="4" fill="#FFFFFF"/>
          <!-- Vermilion hanko seal -->
          <rect x="412" y="32" width="24" height="24" rx="4" fill="#A63A2B"/>
          <rect x="418" y="38" width="12" height="12" rx="2" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
          <!-- Horizontal historical timeline -->
          <line x1="56" y1="128" x2="424" y2="128" stroke="#17325C" stroke-width="2" stroke-opacity="0.35"/>
          <circle cx="92" cy="128" r="7" fill="#A63A2B"/>
          <circle cx="192" cy="128" r="7" fill="#17325C"/>
          <circle cx="292" cy="128" r="7" fill="#17325C"/>
          <circle cx="388" cy="128" r="7" fill="#17325C"/>
          <text x="92" y="108" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#A63A2B">578</text>
          <text x="192" y="108" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#17325C">1889</text>
          <text x="292" y="108" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#17325C">1937</text>
          <text x="388" y="108" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#17325C">1993</text>
          <!-- Company cards -->
          <rect x="46" y="154" width="120" height="104" rx="8" fill="#FCFAF5" stroke="#E0D8C8"/>
          <rect x="180" y="154" width="120" height="104" rx="8" fill="#EAF0F8" stroke="#17325C" stroke-opacity="0.35"/>
          <rect x="314" y="154" width="120" height="104" rx="8" fill="#FCFAF5" stroke="#E0D8C8"/>
          <rect x="58" y="170" width="66" height="9" rx="4" fill="#1A1D24"/>
          <rect x="192" y="170" width="76" height="9" rx="4" fill="#17325C"/>
          <rect x="326" y="170" width="64" height="9" rx="4" fill="#1A1D24"/>
          <rect x="58" y="190" width="92" height="6" rx="3" fill="#6C7280" fill-opacity="0.5"/>
          <rect x="192" y="190" width="96" height="6" rx="3" fill="#4C5261" fill-opacity="0.55"/>
          <rect x="326" y="190" width="90" height="6" rx="3" fill="#6C7280" fill-opacity="0.5"/>
        </svg>`,
    },
    {
      id: "chigai-zukan",
      repoName: "chigai-zukan",
      title: "違い図鑑",
      subtitle: "似ているもの60テーマを図解と比較表で整理",
      url: "https://pg-darksan.github.io/chigai-zukan/",
      domain: "pg-darksan.github.io/chigai-zukan",
      repo: "https://github.com/PG-Darksan/chigai-zukan",
      badge: "学習・図鑑",
      updatedAt: "2026-12-04",
      createdAt: "2026-12-04",
      swatch: "#224A8B",
      summary:
        "くらし・言葉・生き物・お金・ITなど似ているもの60テーマを図解・比較表・180問クイズで解説。",
      details:
        "「意外と説明できない似ているものの違い」60テーマを要点・図解・比較表でひと目でわかるように整理した図鑑サイト。全180問の確認クイズも収録しています。",
      metrics: ["60テーマ", "全180問クイズ"],
      features: [
        "くらし・言葉・生き物・社会・お金・ITの60テーマを比較解説",
        "ひと目で違いがわかる要点・図解・比較表レイアウト",
        "知識を定着させる全180問の確認クイズ付き",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="違い図鑑 プレビュー">
          <rect width="480" height="300" fill="#F8F7F4"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E3DFD7" stroke-width="1.5"/>
          <!-- Side-by-side A vs B comparison cards -->
          <rect x="46" y="46" width="174" height="208" rx="10" fill="#EEF3FC" stroke="#224A8B" stroke-opacity="0.35"/>
          <rect x="260" y="46" width="174" height="208" rx="10" fill="#ECF7F3" stroke="#2B6E57" stroke-opacity="0.35"/>
          <circle cx="240" cy="148" r="18" fill="#1E293B"/>
          <text x="240" y="153" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="11" fill="#FFFFFF">VS</text>
          <rect x="64" y="66" width="42" height="20" rx="10" fill="#224A8B"/>
          <rect x="278" y="66" width="42" height="20" rx="10" fill="#2B6E57"/>
          <rect x="64" y="100" width="118" height="11" rx="4" fill="#1E293B"/>
          <rect x="278" y="100" width="118" height="11" rx="4" fill="#1E293B"/>
          <rect x="64" y="126" width="136" height="26" rx="6" fill="#FFFFFF"/>
          <rect x="64" y="160" width="136" height="26" rx="6" fill="#FFFFFF"/>
          <rect x="64" y="194" width="136" height="26" rx="6" fill="#FFFFFF"/>
          <rect x="278" y="126" width="136" height="26" rx="6" fill="#FFFFFF"/>
          <rect x="278" y="160" width="136" height="26" rx="6" fill="#FFFFFF"/>
          <rect x="278" y="194" width="136" height="26" rx="6" fill="#FFFFFF"/>
        </svg>`,
    },
    {
      id: "aptitude-test-prep",
      repoName: "aptitude-test-prep",
      title: "適性検査ラボ",
      subtitle: "SPI・玉手箱・TG-WEB・CAB・GAB・SCOA",
      url: "https://pg-darksan.github.io/aptitude-test-prep/",
      domain: "pg-darksan.github.io/aptitude-test-prep",
      repo: "https://github.com/PG-Darksan/aptitude-test-prep",
      badge: "学習・図鑑",
      updatedAt: "2026-12-03",
      createdAt: "2026-12-03",
      swatch: "#1E3FA3",
      summary:
        "SPI・玉手箱・TG-WEB・CAB・GAB・SCOA 完全オリジナル280問＆6軸性格診断。",
      details:
        "就職・転職の主要6種類の適性検査に対応したオリジナル精選280問・模擬テスト・6軸性格診断を備えた対策Webアプリです。",
      metrics: ["6種280問", "6軸性格診断"],
      features: [
        "SPI・玉手箱・TG-WEB・CAB・GAB・SCOA の6方式に対応",
        "完全オリジナル精選280問の演習と時間計測付き模擬テスト",
        "レーダーチャートで傾向を可視化する6軸性格診断",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="適性検査ラボ プレビュー">
          <rect width="480" height="300" fill="#F8F6F1"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E0DBD0" stroke-width="1.5"/>
          <!-- Left quiz panel -->
          <rect x="44" y="42" width="204" height="216" rx="10" fill="#F9F8F4" stroke="#E0DBD0"/>
          <rect x="58" y="56" width="58" height="18" rx="9" fill="#1E3FA3"/>
          <rect x="58" y="88" width="168" height="10" rx="4" fill="#1B2738"/>
          <rect x="58" y="106" width="140" height="7" rx="3.5" fill="#5A6778" fill-opacity="0.5"/>
          <rect x="58" y="132" width="176" height="28" rx="6" fill="#FFFFFF" stroke="#D5D0C5"/>
          <rect x="58" y="168" width="176" height="28" rx="6" fill="#EEF2FD" stroke="#1E3FA3" stroke-width="1.6"/>
          <rect x="58" y="204" width="176" height="28" rx="6" fill="#FFFFFF" stroke="#D5D0C5"/>
          <!-- Right 6-axis hexagon radar chart -->
          <rect x="264" y="42" width="172" height="216" rx="10" fill="#FFFFFF" stroke="#E0DBD0"/>
          <polygon points="350,82 404,113 404,175 350,206 296,175 296,113" fill="none" stroke="#D5DCE8" stroke-width="1.4"/>
          <polygon points="350,104 385,124 385,164 350,184 315,164 315,124" fill="none" stroke="#E5E9F2" stroke-width="1.2"/>
          <polygon points="350,92 396,120 388,168 350,192 310,162 308,118" fill="#1E3FA3" fill-opacity="0.20" stroke="#1E3FA3" stroke-width="2"/>
          <circle cx="350" cy="92" r="3.5" fill="#1E3FA3"/>
          <circle cx="396" cy="120" r="3.5" fill="#1E3FA3"/>
          <circle cx="388" cy="168" r="3.5" fill="#1E3FA3"/>
          <circle cx="350" cy="192" r="3.5" fill="#1E3FA3"/>
          <circle cx="310" cy="162" r="3.5" fill="#1E3FA3"/>
          <circle cx="308" cy="118" r="3.5" fill="#1E3FA3"/>
          <rect x="308" y="226" width="84" height="10" rx="5" fill="#EEF2FD"/>
        </svg>`,
    },
    {
      id: "ai-coding-cli-guide",
      repoName: "ai-coding-cli-guide",
      title: "AI Coding CLI リファレンス",
      subtitle: "Codex・Claude Code・Antigravity 完全解説",
      url: "https://pg-darksan.github.io/ai-coding-cli-guide/",
      domain: "pg-darksan.github.io/ai-coding-cli-guide",
      repo: "https://github.com/PG-Darksan/ai-coding-cli-guide",
      badge: "リファレンス",
      updatedAt: "2026-12-05",
      createdAt: "2026-12-04",
      swatch: "#1F2937",
      summary:
        "Codex・Claude Code・Antigravity のコマンド・MCP・Hooks・Skills 網羅ガイド。",
      details:
        "OpenAI Codex CLI・Anthropic Claude Code・Google Antigravity のスラッシュコマンド、MCPツール、内蔵ツール、Hooks、Agent Skills、CLIフラグを横断解説する日本語リファレンスです。",
      metrics: ["3大AI CLI比較", "MCP・Skills網羅"],
      features: [
        "Codex CLI・Claude Code・Antigravity を横断比較できる日本語リファレンス",
        "スラッシュコマンド・MCPツール・内蔵ツール・Hooks・Agent Skills を体系整理",
        "CLIフラグ・ショートカット・設定例のクイック参照",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI Coding CLI リファレンス プレビュー">
          <rect width="480" height="300" fill="#FAF8F3"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E2DFD6" stroke-width="1.5"/>
          <!-- Terminal header block -->
          <rect x="44" y="40" width="392" height="96" rx="10" fill="#18191D"/>
          <circle cx="62" cy="56" r="4" fill="#EF4444"/>
          <circle cx="76" cy="56" r="4" fill="#F59E0B"/>
          <circle cx="90" cy="56" r="4" fill="#22C55E"/>
          <text x="62" y="88" font-family="monospace" font-size="13" fill="#86EFAC">$ /mcp  /skills  /hooks</text>
          <rect x="62" y="102" width="210" height="7" rx="3.5" fill="#94A3B8" fill-opacity="0.55"/>
          <rect x="62" y="116" width="150" height="6" rx="3" fill="#60A5FA" fill-opacity="0.7"/>
          <!-- 3 CLI comparison columns -->
          <rect x="44" y="150" width="122" height="110" rx="8" fill="#FAF8F3" stroke="#E2DFD6"/>
          <rect x="179" y="150" width="122" height="110" rx="8" fill="#FAF8F3" stroke="#E2DFD6"/>
          <rect x="314" y="150" width="122" height="110" rx="8" fill="#FAF8F3" stroke="#E2DFD6"/>
          <rect x="56" y="164" width="54" height="16" rx="8" fill="#151619"/>
          <rect x="191" y="164" width="76" height="16" rx="8" fill="#B85A34"/>
          <rect x="326" y="164" width="76" height="16" rx="8" fill="#2563EB"/>
          <rect x="56" y="192" width="96" height="6" rx="3" fill="#484B54" fill-opacity="0.45"/>
          <rect x="56" y="208" width="84" height="6" rx="3" fill="#484B54" fill-opacity="0.35"/>
          <rect x="191" y="192" width="96" height="6" rx="3" fill="#484B54" fill-opacity="0.45"/>
          <rect x="191" y="208" width="84" height="6" rx="3" fill="#484B54" fill-opacity="0.35"/>
          <rect x="326" y="192" width="96" height="6" rx="3" fill="#484B54" fill-opacity="0.45"/>
          <rect x="326" y="208" width="84" height="6" rx="3" fill="#484B54" fill-opacity="0.35"/>
        </svg>`,
    },
    {
      id: "trade-guide",
      repoName: "trade-guide",
      title: "Trade Atlas",
      subtitle: "株・FX・仮想通貨のトレード手法と指標ガイド",
      url: "https://pg-darksan.github.io/trade-guide/",
      domain: "pg-darksan.github.io/trade-guide",
      repo: "https://github.com/PG-Darksan/trade-guide",
      badge: "学習・図鑑",
      updatedAt: "2026-12-05",
      createdAt: "2026-12-04",
      swatch: "#205A45",
      summary:
        "株・FX・仮想通貨のトレード手法、PBR・PER・ROE、チャート分析を図解と計算ツールで学ぶ。",
      details:
        "株式・FX・仮想通貨のトレード手法、PBR・PER・ROEなどファンダメンタルズ指標の正しい見方、テクニカル分析、資金管理を図解と計算シミュレーターで体系整理した学習リファレンスです。",
      metrics: ["図解×計算ツール", "株・FX・暗号資産"],
      features: [
        "PBR・PER・ROE など指標の見方とバリュートラップ回避法",
        "チャート分析・トレード手法・資金管理を体系的に図解",
        "リスク管理・ポジションサイズ計算シミュレーター内蔵",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trade Atlas プレビュー">
          <rect width="480" height="300" fill="#FAF7F1"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E5DFD2" stroke-width="1.5"/>
          <!-- Dark ink chart panel -->
          <rect x="44" y="40" width="268" height="156" rx="10" fill="#1A222E"/>
          <!-- Moving average curve -->
          <path d="M62 154 Q118 142, 162 118 T296 76" fill="none" stroke="#E8C75A" stroke-width="2" stroke-dasharray="4 3"/>
          <!-- Candlesticks -->
          <line x1="78" y1="138" x2="78" y2="174" stroke="#34D399" stroke-width="1.5"/>
          <rect x="72" y="146" width="12" height="20" rx="2" fill="#34D399"/>
          <line x1="108" y1="126" x2="108" y2="164" stroke="#F87171" stroke-width="1.5"/>
          <rect x="102" y="134" width="12" height="18" rx="2" fill="#F87171"/>
          <line x1="138" y1="112" x2="138" y2="152" stroke="#34D399" stroke-width="1.5"/>
          <rect x="132" y="120" width="12" height="24" rx="2" fill="#34D399"/>
          <line x1="168" y1="98" x2="168" y2="138" stroke="#34D399" stroke-width="1.5"/>
          <rect x="162" y="106" width="12" height="22" rx="2" fill="#34D399"/>
          <line x1="198" y1="104" x2="198" y2="138" stroke="#F87171" stroke-width="1.5"/>
          <rect x="192" y="110" width="12" height="16" rx="2" fill="#F87171"/>
          <line x1="228" y1="82" x2="228" y2="124" stroke="#34D399" stroke-width="1.5"/>
          <rect x="222" y="90" width="12" height="24" rx="2" fill="#34D399"/>
          <line x1="258" y1="68" x2="258" y2="108" stroke="#34D399" stroke-width="1.5"/>
          <rect x="252" y="76" width="12" height="22" rx="2" fill="#34D399"/>
          <!-- Right KPI / calculator panel -->
          <rect x="326" y="40" width="110" height="46" rx="8" fill="#E9F4EF" stroke="#205A45" stroke-opacity="0.3"/>
          <text x="340" y="60" font-family="monospace" font-size="10" fill="#205A45">PBR / PER</text>
          <rect x="340" y="68" width="64" height="7" rx="3.5" fill="#205A45"/>
          <rect x="326" y="96" width="110" height="46" rx="8" fill="#FAF7F1" stroke="#E5DFD2"/>
          <text x="340" y="116" font-family="monospace" font-size="10" fill="#475569">ROE %</text>
          <rect x="340" y="124" width="54" height="7" rx="3.5" fill="#1A222E" fill-opacity="0.7"/>
          <rect x="326" y="152" width="110" height="44" rx="8" fill="#FAF7F1" stroke="#E5DFD2"/>
          <!-- Bottom indicator pills -->
          <rect x="44" y="212" width="124" height="46" rx="8" fill="#FAF7F1" stroke="#E5DFD2"/>
          <rect x="180" y="212" width="124" height="46" rx="8" fill="#FAF7F1" stroke="#E5DFD2"/>
          <rect x="316" y="212" width="120" height="46" rx="8" fill="#205A45"/>
        </svg>`,
    },
    {
      id: "sns-signup-hub",
      repoName: "sns-signup-hub",
      title: "SNS Signup Hub",
      subtitle: "100以上のSNSアカウント作成ページポータル",
      url: "https://pg-darksan.github.io/sns-signup-hub/",
      domain: "pg-darksan.github.io/sns-signup-hub",
      repo: "https://github.com/PG-Darksan/sns-signup-hub",
      badge: "ポータル",
      updatedAt: "2026-12-05",
      createdAt: "2026-12-04",
      swatch: "#1B56C6",
      summary:
        "国内外100以上のSNS・発信プラットフォームの公式登録ページへ一発アクセス。",
      details:
        "X・Instagram・TikTok・YouTube・Bluesky・Threads・LINE・Discord・GitHub など100以上の公式アカウント作成ページを集約。作成済みチェック・お気に入り一括起動・用途別パックに対応しています。",
      metrics: ["100+ プラットフォーム", "一括起動・管理"],
      features: [
        "国内外100以上のSNS・コミュニティ公式登録ページをカテゴリ整理",
        "作成済みチェックマーク・お気に入り登録＆一括オープン機能",
        "用途別パックで必要な発信アカウントをまとめて開設",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SNS Signup Hub プレビュー">
          <rect width="480" height="300" fill="#F7F5F0"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E5E0D6" stroke-width="1.5"/>
          <!-- Header pills -->
          <rect x="44" y="40" width="94" height="22" rx="11" fill="#1B56C6"/>
          <rect x="146" y="40" width="76" height="22" rx="11" fill="#EFECE6"/>
          <rect x="230" y="40" width="76" height="22" rx="11" fill="#EFECE6"/>
          <rect x="364" y="40" width="72" height="22" rx="11" fill="#E8F5EE"/>
          <!-- 3x2 platform signup grid -->
          <rect x="44" y="78" width="122" height="84" rx="10" fill="#FCFBF8" stroke="#E5E0D6"/>
          <rect x="179" y="78" width="122" height="84" rx="10" fill="#EEF4FF" stroke="#1B56C6" stroke-opacity="0.45"/>
          <rect x="314" y="78" width="122" height="84" rx="10" fill="#FCFBF8" stroke="#E5E0D6"/>
          <rect x="44" y="174" width="122" height="84" rx="10" fill="#FCFBF8" stroke="#E5E0D6"/>
          <rect x="179" y="174" width="122" height="84" rx="10" fill="#FCFBF8" stroke="#E5E0D6"/>
          <rect x="314" y="174" width="122" height="84" rx="10" fill="#FCFBF8" stroke="#E5E0D6"/>
          <!-- Platform badges + checkmarks -->
          <circle cx="68" cy="104" r="11" fill="#18181B"/>
          <circle cx="146" cy="96" r="8" fill="#16A34A"/>
          <circle cx="203" cy="104" r="11" fill="#1B56C6"/>
          <circle cx="281" cy="96" r="8" fill="#16A34A"/>
          <circle cx="338" cy="104" r="11" fill="#DC2626"/>
          <circle cx="68" cy="200" r="11" fill="#0284C7"/>
          <circle cx="203" cy="200" r="11" fill="#059669"/>
          <circle cx="338" cy="200" r="11" fill="#4F46E5"/>
          <rect x="58" y="132" width="90" height="8" rx="4" fill="#1F2937" fill-opacity="0.72"/>
          <rect x="193" y="132" width="90" height="8" rx="4" fill="#1B56C6"/>
          <rect x="328" y="132" width="90" height="8" rx="4" fill="#1F2937" fill-opacity="0.72"/>
          <rect x="58" y="228" width="90" height="8" rx="4" fill="#1F2937" fill-opacity="0.65"/>
          <rect x="193" y="228" width="90" height="8" rx="4" fill="#1F2937" fill-opacity="0.65"/>
          <rect x="328" y="228" width="90" height="8" rx="4" fill="#1F2937" fill-opacity="0.65"/>
        </svg>`,
    },
    {
      id: "nearby-companies",
      repoName: "nearby-companies",
      title: "周辺企業マップ",
      subtitle: "現在地から近くの企業・本社を検索",
      url: "https://pg-darksan.github.io/nearby-companies/",
      domain: "pg-darksan.github.io/nearby-companies",
      repo: "https://github.com/PG-Darksan/nearby-companies",
      badge: "地図",
      updatedAt: "2026-11-20",
      createdAt: "2026-11-20",
      swatch: "#2563EB",
      summary:
        "現在地周辺の企業・本社・工場を地図検索。法人番号表示・業種フィルタ・CSV出力対応。",
      details:
        "OpenStreetMap と Wikipedia / Wikidata を自動統合し、周辺の企業オフィス・上場企業本社・13桁法人番号を地図とリストで一覧表示。500m〜5kmの範囲切替やCSV出力に対応しています。",
      metrics: ["現在地検索", "法人番号・CSV"],
      features: [
        "Geolocation API による現在地ワンタップ検索と地図中心での再検索",
        "OSM ＋ Wikipedia / Wikidata 統合で上場本社・13桁法人番号を表示",
        "IT・製造・金融・士業などの業種フィルタと距離順ソート",
        "検索結果の CSV ダウンロード対応",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="周辺企業マップ プレビュー">
          <rect width="480" height="300" fill="#F8FAFC"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
          <rect x="26" y="22" width="166" height="256" rx="12" fill="#F8FAFC"/>
          <rect x="180" y="22" width="12" height="256" fill="#F8FAFC"/>
          <line x1="192" y1="22" x2="192" y2="278" stroke="#E2E8F0"/>
          <rect x="40" y="38" width="138" height="26" rx="7" fill="#FFFFFF" stroke="#CBD5E1"/>
          <rect x="40" y="76" width="138" height="54" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
          <circle cx="54" cy="92" r="5" fill="#2563EB"/>
          <rect x="66" y="88" width="88" height="7" rx="3.5" fill="#0F172A"/>
          <rect x="40" y="140" width="138" height="54" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
          <circle cx="54" cy="156" r="5" fill="#059669"/>
          <rect x="40" y="204" width="138" height="54" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
          <circle cx="54" cy="220" r="5" fill="#EA580C"/>
          <rect x="204" y="36" width="236" height="228" rx="10" fill="#EEF4FA" stroke="#E2E8F0"/>
          <rect x="220" y="54" width="54" height="36" rx="4" fill="#E2EBF3"/>
          <rect x="288" y="54" width="68" height="36" rx="4" fill="#E2EBF3"/>
          <rect x="370" y="54" width="54" height="46" rx="4" fill="#E2EBF3"/>
          <rect x="220" y="106" width="64" height="48" rx="4" fill="#E2EBF3"/>
          <rect x="300" y="112" width="58" height="42" rx="4" fill="#E2EBF3"/>
          <rect x="372" y="116" width="52" height="58" rx="4" fill="#E2EBF3"/>
          <circle cx="322" cy="150" r="76" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-opacity="0.35" stroke-width="1.5"/>
          <circle cx="322" cy="150" r="7" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
          <circle cx="268" cy="116" r="8" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="356" cy="108" r="8" fill="#059669" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="378" cy="178" r="8" fill="#EA580C" stroke="#FFFFFF" stroke-width="2"/>
        </svg>`,
    },
    {
      id: "gushihyuuma",
      repoName: "gushihyuuma",
      title: "具志アンデルソン飛雄馬 公式",
      subtitle: "人権講演家 具志アンデルソン飛雄馬 公式サイト",
      url: "https://jinken-gushi.com/",
      domain: "jinken-gushi.com",
      repo: "https://github.com/PG-Darksan/gushihyuuma",
      badge: "制作実績",
      updatedAt: "2026-11-25",
      createdAt: "2026-04-17",
      swatch: "#C2693A",
      summary:
        "人権講演家・具志アンデルソン飛雄馬氏の公式HP（実績・動画・講演依頼フォーム）。",
      details:
        "全国累計1,300回以上の講演実績を持つ具志アンデルソン飛雄馬氏の公式ホームページ。プロフィール・実績・動画・ギャラリー・講演依頼フォームとSEO対策を一貫実装しています。",
      metrics: ["公式HP制作", "9ページ"],
      features: [
        "ホーム・プロフィール・講演実績・動画・ギャラリー・依頼フォームの多ページ設計",
        "クリーム × テラコッタ × ティールの温かみある配色",
        "OGP・canonical・sitemap.xml などのSEO基礎実装",
        "独自ドメイン（jinken-gushi.com）運用",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="具志アンデルソン飛雄馬 公式サイト プレビュー">
          <rect width="480" height="300" fill="#FAF6F1"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E9DFD3" stroke-width="1.5"/>
          <rect x="26" y="22" width="428" height="38" rx="12" fill="#FAF6F1"/>
          <rect x="26" y="48" width="428" height="12" fill="#FAF6F1"/>
          <circle cx="52" cy="41" r="10" fill="#C2693A"/>
          <rect x="70" y="38" width="66" height="6" rx="3" fill="#2A2A2A"/>
          <rect x="400" y="33" width="38" height="16" rx="8" fill="#C2693A"/>
          <rect x="48" y="84" width="78" height="6" rx="3" fill="#2D7A6F"/>
          <rect x="48" y="102" width="182" height="15" rx="4" fill="#2A2A2A"/>
          <rect x="48" y="124" width="150" height="15" rx="4" fill="#C2693A"/>
          <rect x="48" y="152" width="176" height="7" rx="3.5" fill="#6B6B6B" fill-opacity="0.55"/>
          <rect x="48" y="192" width="84" height="26" rx="13" fill="#C2693A"/>
          <rect x="266" y="76" width="166" height="180" rx="12" fill="#F0EAE0"/>
          <path d="M266 226 C306 198, 366 196, 432 218 L432 256 L266 256 Z" fill="#C2693A" fill-opacity="0.18"/>
          <circle cx="349" cy="134" r="28" fill="#C2693A" fill-opacity="0.28"/>
          <path d="M305 218 C305 184, 326 172, 349 172 C372 172, 393 184, 393 218 Z" fill="#2D7A6F" fill-opacity="0.32"/>
        </svg>`,
    },
  ],

  extensions: [
    {
      id: "mouse-gesture",
      title: "マウスジェスチャー・タブ操作",
      subtitle: "Mouse Gestures – Tab Control",
      url: "https://hisator-notebook.com/extensions.html#mouse-gesture",
      domain: "Chrome / Edge / Firefox",
      repo: "https://github.com/PG-Darksan/mouse-gesture-tab",
      badge: "拡張機能",
      updatedAt: "2026-11-21",
      createdAt: "2026-11-21",
      swatch: "#2563EB",
      summary:
        "右ドラッグで上下左右に描くだけでタブ切替・閉じる・戻る/進むを実行。",
      details:
        "右ボタンを押したまま全12種類の形を描くだけで、タブの切替・新規作成・閉じる・復元・戻る/進む・再読み込みなどを素早く実行。青い軌跡と操作ガイドを表示し、外部送信ゼロで軽快に動作します。",
      metrics: ["12種×13操作", "外部送信ゼロ"],
      features: [
        "上下左右4方向＋1回曲がる8種の計12形状に13種の操作を自由割当",
        "描画中に青い軌跡と実行操作名をガイド表示（Escで中止可能）",
        "Chrome / Edge / Firefox 対応・完全ローカル動作＆外部送信ゼロ",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="マウスジェスチャー・タブ操作 プレビュー">
          <rect width="480" height="300" fill="#EFF4FB"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#CBD8EA" stroke-width="1.5"/>
          <rect x="26" y="22" width="428" height="36" rx="12" fill="#E3ECF7"/>
          <rect x="26" y="46" width="428" height="12" fill="#E3ECF7"/>
          <rect x="40" y="30" width="96" height="28" rx="7" fill="#FFFFFF"/>
          <rect x="54" y="40" width="54" height="6" rx="3" fill="#2563EB"/>
          <rect x="142" y="32" width="84" height="24" rx="6" fill="#D5E2F2"/>
          <rect x="232" y="32" width="84" height="24" rx="6" fill="#D5E2F2"/>
          <rect x="52" y="78" width="160" height="10" rx="4" fill="#E2E8F0"/>
          <rect x="52" y="98" width="376" height="8" rx="4" fill="#EEF2F6"/>
          <rect x="52" y="198" width="170" height="56" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
          <rect x="238" y="198" width="190" height="56" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
          <path d="M168 106 L168 206 L314 206" fill="none" stroke="#2563EB" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="168" cy="106" r="6" fill="#2563EB" fill-opacity="0.3"/>
          <circle cx="168" cy="106" r="3.5" fill="#2563EB"/>
          <polygon points="326,206 308,196 308,216" fill="#2563EB"/>
          <rect x="184" y="132" width="144" height="38" rx="19" fill="#172554" fill-opacity="0.92"/>
          <text x="256" y="156" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="13" fill="#FFFFFF">↓→ タブを閉じる</text>
        </svg>`,
    },
    {
      id: "tempo-speed",
      title: "動画再生速度変更 (Tempo)",
      subtitle: "Tempo – Video Playback Speed",
      url: "https://hisator-notebook.com/extensions.html#tempo-speed",
      domain: "Chrome / Edge / Firefox",
      repo: "https://github.com/PG-Darksan/tempo-video-playback-speed",
      badge: "拡張機能",
      updatedAt: "2026-11-21",
      createdAt: "2026-11-21",
      swatch: "#0D9488",
      summary:
        "Web動画の再生速度を 0.25〜16倍まで 0.01単位で自在に変更できる拡張機能。",
      details:
        "HTML5動画の再生速度を 0.25倍〜16倍まで 0.01倍刻みで調整可能。1/2/4/8/16倍プリセット、動画上の折りたたみパネル、速度の自動記憶、12言語UIに対応しています。",
      metrics: ["0.25〜16倍", "0.01単位・12言語"],
      features: [
        "0.25倍〜最大16倍を 0.01倍単位で微調整＆1・2・4・8・16倍ワンタップ",
        "ツールバー一括操作と動画上の小さな折りたたみパネルの両対応",
        "サイト別の速度記憶・キーボード操作・12言語対応・外部送信ゼロ",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="動画再生速度変更 Tempo プレビュー">
          <rect width="480" height="300" fill="#EDF6F5"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#132229" stroke="#99D1CA" stroke-width="1.5"/>
          <circle cx="150" cy="138" r="46" fill="#FFFFFF" fill-opacity="0.08"/>
          <polygon points="140,118 174,138 140,158" fill="#FFFFFF" fill-opacity="0.88"/>
          <rect x="46" y="246" width="388" height="6" rx="3" fill="#FFFFFF" fill-opacity="0.18"/>
          <rect x="46" y="246" width="218" height="6" rx="3" fill="#14B8A6"/>
          <circle cx="264" cy="249" r="6" fill="#FFFFFF"/>
          <rect x="234" y="42" width="200" height="176" rx="12" fill="#FFFFFF" stroke="#CBD5E1"/>
          <rect x="250" y="58" width="54" height="18" rx="9" fill="#CCFBF1"/>
          <text x="277" y="71" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#0F766E">TEMPO</text>
          <text x="416" y="75" text-anchor="end" font-family="monospace" font-weight="700" font-size="22" fill="#0F172A">2.50×</text>
          <rect x="250" y="96" width="168" height="6" rx="3" fill="#E2E8F0"/>
          <rect x="250" y="96" width="96" height="6" rx="3" fill="#0D9488"/>
          <circle cx="346" cy="99" r="7" fill="#0D9488" stroke="#FFFFFF" stroke-width="2"/>
          <rect x="250" y="122" width="30" height="24" rx="6" fill="#F1F5F9"/>
          <rect x="284" y="122" width="30" height="24" rx="6" fill="#0D9488"/>
          <rect x="318" y="122" width="30" height="24" rx="6" fill="#F1F5F9"/>
          <rect x="352" y="122" width="30" height="24" rx="6" fill="#F1F5F9"/>
          <rect x="386" y="122" width="32" height="24" rx="6" fill="#F1F5F9"/>
          <text x="265" y="138" text-anchor="middle" font-family="monospace" font-size="10" fill="#475569">1×</text>
          <text x="299" y="138" text-anchor="middle" font-family="monospace" font-weight="700" font-size="10" fill="#FFFFFF">2×</text>
          <text x="333" y="138" text-anchor="middle" font-family="monospace" font-size="10" fill="#475569">4×</text>
          <text x="367" y="138" text-anchor="middle" font-family="monospace" font-size="10" fill="#475569">8×</text>
          <text x="402" y="138" text-anchor="middle" font-family="monospace" font-size="10" fill="#475569">16×</text>
          <rect x="250" y="160" width="168" height="24" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/>
        </svg>`,
    },
    {
      id: "side-memo",
      title: "Side Memo（サイドメモ）",
      subtitle: "サイドパネルに引用元つきメモ＆AI入力",
      url: "https://hisator-notebook.com/extensions.html#side-memo",
      domain: "Edge / Firefox（Chrome準備中）",
      repo: null,
      badge: "拡張機能",
      updatedAt: "2026-11-22",
      createdAt: "2026-11-21",
      swatch: "#B85A34",
      summary:
        "Webページを見ながらサイドパネルにメモ保存。フォルダー整理・AI入力対応。",
      details:
        "ページの文章・リンク・画像をドラッグ＆右クリックで引用元URLつき保存。最大16階層のフォルダー整理、複数選択での一括検索、ChatGPT / Gemini / Claude 入力欄への書き込みに対応しています。",
      metrics: ["16階層整理", "AI入力対応"],
      features: [
        "ドラッグ＆右クリックで文章・リンク・画像を引用元URLつきで保存",
        "最大16階層のフォルダー整理・TXT / Markdown / JSON 書き出し",
        "選んだメモを ChatGPT / Gemini / Claude の入力欄へワンクリック記入",
      ],
      previewSvg: `
        <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side Memo サイドメモ プレビュー">
          <rect width="480" height="300" fill="#F7F1EC"/>
          <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="#E2D6CC" stroke-width="1.5"/>
          <rect x="26" y="22" width="248" height="28" rx="12" fill="#F3EDE7"/>
          <rect x="26" y="38" width="248" height="12" fill="#F3EDE7"/>
          <circle cx="44" cy="36" r="4" fill="#C4B5A7"/>
          <circle cx="58" cy="36" r="4" fill="#C4B5A7"/>
          <rect x="46" y="70" width="144" height="12" rx="4" fill="#2B2521" fill-opacity="0.82"/>
          <rect x="46" y="94" width="204" height="7" rx="3.5" fill="#9A8B7E" fill-opacity="0.5"/>
          <rect x="42" y="130" width="206" height="30" rx="6" fill="#FCE7DC" stroke="#B85A34" stroke-dasharray="4 3"/>
          <rect x="52" y="141" width="166" height="7" rx="3.5" fill="#B85A34"/>
          <path d="M250 145 L286 145" stroke="#B85A34" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="292,145 284,140 284,150" fill="#B85A34"/>
          <rect x="46" y="214" width="196" height="42" rx="8" fill="#FAF6F2" stroke="#E8DDD3"/>
          <rect x="274" y="22" width="180" height="256" rx="12" fill="#1D232A"/>
          <rect x="274" y="22" width="14" height="256" fill="#1D232A"/>
          <rect x="290" y="38" width="84" height="10" rx="4" fill="#FFFFFF"/>
          <circle cx="430" cy="43" r="6" fill="#B85A34"/>
          <rect x="290" y="62" width="54" height="18" rx="9" fill="#B85A34"/>
          <rect x="350" y="62" width="48" height="18" rx="9" fill="#2E3843"/>
          <rect x="290" y="92" width="148" height="48" rx="8" fill="#26303A" stroke="#3B4856"/>
          <rect x="290" y="148" width="148" height="48" rx="8" fill="#26303A" stroke="#B85A34" stroke-width="1.4"/>
          <rect x="290" y="218" width="148" height="42" rx="8" fill="#26303A"/>
          <rect x="300" y="229" width="62" height="20" rx="5" fill="#B85A34"/>
          <rect x="368" y="229" width="60" height="20" rx="5" fill="#334155"/>
        </svg>`,
    },
  ],
};
