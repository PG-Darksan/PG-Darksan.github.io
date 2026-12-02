# Darksan Works — 制作ホームページ・Webアプリ一覧

Darksan（[@PG-Darksan](https://github.com/PG-Darksan)）がこれまでに制作・公開したホームページおよびWebアプリケーションを1か所にまとめたポータルサイトです。

- **公開URL (GitHub Pages)**: https://pg-darksan.github.io/

## 掲載サイト（全9サイト）

| # | サイト名 | カテゴリ | 公開URL |
|---:|---|---|---|
| 1 | HisatorNotebook 公式サイト | 公式サイト | https://hisator-notebook.com/ |
| 2 | StudyLab（総合学習帳） | 学習・図鑑 | https://study-lab.hisator-notebook.com/ |
| 3 | IT図鑑（IT-lab） | 学習・図鑑 | https://it-lab.hisator-notebook.com/ |
| 4 | ふるさと図鑑 | 学習・図鑑 | https://furusato.hisator-notebook.com/ |
| 5 | トリビアラボ（雑学チャレンジ） | クイズ・地図 | https://trivia.hisator-notebook.com/ |
| 6 | 出会いレーダー | クイズ・地図 | https://matching.hisator-notebook.com/ |
| 7 | 入試英単語 | 学習・図鑑 | https://pg-darksan.github.io/English-words/ |
| 8 | 周辺企業マップ | クイズ・地図 | https://pg-darksan.github.io/nearby-companies/ |
| 9 | 人権講演家 具志アンデルソン飛雄馬 公式サイト | 制作実績 | https://jinken-gushi.com/ |

あわせて `hisator-notebook.com/extensions.html` で紹介しているブラウザ拡張機能（マウスジェスチャー・タブ操作 / Tempo 動画再生速度変更 / Side Memo）への案内も掲載しています。

## 主な機能

- カテゴリ絞り込み（すべて / 学習・図鑑 / クイズ・地図 / 公式サイト・制作実績）
- キーワード検索（日本語・英語・タグ・ドメイン対応、`/` キーで検索フォーカス）
- 並び替え（おすすめ順・更新が新しい順・公開が新しい順・名前順）
- ギャラリー表示 / コンパクト一覧表示の切り替え
- 各サイトの詳細モーダル（主な特徴・更新日・GitHubリンク・URLコピー）
- 全公開URLクイック一覧とワンクリックURLコピー
- ライト / ダークテーマ切り替え

## 新しいサイトを追加する方法

`data.js` 内の `PORTAL_DATA.sites` 配列に新しいサイトオブジェクトを1件追加してプッシュするだけで、一覧カード・検索・クイックURL一覧に自動反映されます。
