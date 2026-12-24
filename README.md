# 南島原ステンドグラスカフェ ホームページ（たたき台）

Astro + Sveltia CMS + GitHub + Cloudflare Pages を想定した、Gitベースのカフェサイトです。
店名・住所・メニュー・写真はすべて仮の内容です。

## ローカルで見る

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

生成物は `dist/` に出力されます。Cloudflare Pagesでは、ビルドコマンドを `npm run build`、出力ディレクトリを `dist` に設定してください。

## 管理ページ

- URL: `/admin/`
- 設定: `public/admin/config.yml`
- 公開前に `backend.repo` を実際のGitHubリポジトリ（`owner/repo`）へ差し替えてください。
- GitHubログイン認証には、Cloudflare WorkerなどのOAuth仲介が必要です（設計案参照）。

店主が管理ページで変更できるもの:

- 店名、キャッチコピー、トップ写真
- お店紹介
- メニュー（追加・価格変更・売り切れ表示）
- お知らせ
- 営業時間、定休日、住所、駐車場、リンク

## コンテンツの場所

- 基本情報: `src/content/settings.json`
- メニュー: `src/content/menu/*.json`
- お知らせ: `src/content/news/*.md`
- アップロード写真: `src/assets/uploads/`

## 次にやること

1. 2026-12-29の訪問で店名・住所・営業時間・メニュー・実写真を集める
2. GitHubリポジトリを作成し、`public/admin/config.yml` の `backend.repo` を差し替える
3. Cloudflare Pagesへ接続し、自動デプロイを確認する
4. 店主のGitHubアカウントを招待し、管理ページで写真差し替えを試してもらう
5. GoogleビジネスプロフィールとInstagramへサイトURLを登録する
