# IT・株 大学

[IT・株 大学](https://it.stu345.com/) の記事、画像、サイトのソースコードを管理するリポジトリです。WordPressからAstro製の静的サイトへの移行を進めています。

## ローカルでの確認

Node.js 24とnpmを使用します。

```bash
npm ci
npm run dev -- --port 4325
```

ブラウザで表示されたURL（通常は `http://localhost:4325/`）を開きます。記事データは `src/data/posts/`、レイアウトは `src/layouts/`、画像などは `public/` にあります。

## 検証

```bash
npm run check:files
npm run build
npm run check:site
```

移行確認中は検索エンジンに登録されないよう `noindex` を設定しています。本番公開前に検索・解析・広告などの設定を確認してください。WordPressの非公開データやバックアップはリポジトリに含めません。

記事中の一部動画は、Gitで管理する各ファイルを1 MiB以下にするため分割して保存しています。ブラウザで読み込み時に結合して再生します。動画の再生にはJavaScriptが必要です。

## Cloudflareへのデプロイ

Cloudflare Workers BuildsにGitHubリポジトリを接続し、次の設定を使用します。Workers Static Assetsで `dist/` を配信します。

| 設定 | 値 |
| --- | --- |
| Worker名 | `it-blog` |
| 本番ブランチ | `main` |
| Node.js | 24（`.nvmrc`） |
| ビルドコマンド | `npm run build` |
| デプロイコマンド | `npx wrangler deploy` |
| プレビューコマンド | `npx wrangler preview` |
| ルートディレクトリ | リポジトリのルート |

接続後は `main` へのpushで自動的にビルド・デプロイされます。現在は仮公開用に [workers.dev](https://it-blog.st34-satoshi.workers.dev/) を有効にし、全ページに `noindex` を付けています。WordPressから独自ドメインを切り替える前に表示、動画、検索、サイトマップ、広告・アクセス解析を確認してください。切り替えは別途実施し、完了後は `workers_dev` の無効化と `noindex` の見直しが必要です。

ローカルでCloudflareの配信動作を確認する場合は `npm run preview:cloudflare` を使います。GitHub ActionsではPRと `main` へのpush時にファイルサイズとサイト内参照を検査します。

## 広告

移行前のサイトと同じGoogle AdSenseのパブリッシャーID・広告枠を使用します。ビルド変数 `SITE_ENV=production` の `main` ビルドのみ広告枠を生成し、広告の読み込みは `it.stu345.com` 上に限定します。`workers.dev` やPRプレビューでは広告を配信しません。

独自ドメインの切り替え後、Cloudflareの **Settings → Builds → Build variables and secrets** に `SITE_ENV=production` を設定して再ビルドし、AdSenseの管理画面で広告表示と `ads.txt` の状態を確認してください。検索登録用の `noindex` の解除は、本番切り替え時に別途必要です。
