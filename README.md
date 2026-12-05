# Darksan Works

Darksan（[@PG-Darksan](https://github.com/PG-Darksan)）が制作・公開している **Webサイト** と **ブラウザ拡張機能** をまとめたポータルサイトです。

- **公開URL (GitHub Pages)**: https://pg-darksan.github.io/

## ソースコード編集不要の自動追加機能

新しく GitHub Pages で公開したリポジトリ（`has_pages: true`）は、このリポジトリのソースコードを編集しなくても自動的に検出・表示されます。

1. ページ表示時に GitHub 公開 API（`users/PG-Darksan/repos`）から公開中の Pages リポジトリを取得（2分キャッシュ・右上の更新アイコン `↻` で即再取得）
2. `raw.githubusercontent.com` から `CNAME` / `dist/CNAME` と `index.html` / `dist/index.html` の `<title>`・`<meta name="description">` を自動抽出（独自ドメインも自動解決）
3. `<meta name="robots" content="noindex">` を含む非公開・認証ページや、除外リスト（`PG-Darksan.github.io`・`Kamispec`・`English-words`・`gunpla-recognition-report`）は自動スキップ
4. 新規検出サイトにはデザイン調和型のミニチュアブラウザ SVG サムネイルを自動生成

## 掲載Webサイト（現在16件＋以後自動追加）

| # | サイト名 | 公開URL |
|---:|---|---|
| 1 | HisatorNotebook | https://hisator-notebook.com/ |
| 2 | StudyLab（英単語11,009語統合） | https://study-lab.hisator-notebook.com/ |
| 3 | IT図鑑 | https://it-lab.hisator-notebook.com/ |
| 4 | ふるさと図鑑 | https://furusato.hisator-notebook.com/ |
| 5 | トリビアラボ | https://trivia.hisator-notebook.com/ |
| 6 | 出会いレーダー | https://matching.hisator-notebook.com/ |
| 7 | ボランティアレーダー | https://pg-darksan.github.io/volunteer/ |
| 8 | 神話と聖書の書庫 | https://myth-bible.hisator-notebook.com/ |
| 9 | 企業歴史図鑑 | https://pg-darksan.github.io/company-history/ |
| 10 | 違い図鑑 | https://pg-darksan.github.io/chigai-zukan/ |
| 11 | 適性検査ラボ | https://pg-darksan.github.io/aptitude-test-prep/ |
| 12 | AI Coding CLI リファレンス | https://pg-darksan.github.io/ai-coding-cli-guide/ |
| 13 | Trade Atlas | https://pg-darksan.github.io/trade-guide/ |
| 14 | SNS Signup Hub | https://pg-darksan.github.io/sns-signup-hub/ |
| 15 | 周辺企業マップ | https://pg-darksan.github.io/nearby-companies/ |
| 16 | 具志アンデルソン飛雄馬 公式 | https://jinken-gushi.com/ |

## ブラウザ拡張機能（3件）

| # | 拡張機能名 | 紹介ページ |
|---:|---|---|
| 1 | マウスジェスチャー・タブ操作 | https://hisator-notebook.com/extensions.html#mouse-gesture |
| 2 | 動画再生速度変更 (Tempo) | https://hisator-notebook.com/extensions.html#tempo-speed |
| 3 | Side Memo（サイドメモ） | https://hisator-notebook.com/extensions.html#side-memo |
