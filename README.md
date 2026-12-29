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

検索・サイトマップ・アクセス解析は本番用に設定しています。プレビューは検索エンジンに登録されないようにしています。WordPressの非公開データやバックアップはリポジトリに含めません。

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

`main` へのpushで自動的にビルド・デプロイされます。本番ビルドにはCloudflareのBuild variablesで `SITE_ENV=production` を設定します。仮公開先の [workers.dev](https://it-blog.st34-satoshi.workers.dev/) とPRプレビューは `X-Robots-Tag` などで検索対象から除外し、広告・アクセス解析を実行しません。

本番の `it.stu345.com/*` は `wrangler.jsonc` のWorkerルートで配信し、既存のAレコードをプロキシしています。旧サイトへの切り戻しが必要な場合は、対象DNSレコードのプロキシを無効にして旧サーバーへの接続を復元します。DNS設定のバックアップはCloudflareから別途保存してください。

ローカルでCloudflareの配信動作を確認する場合は `npm run preview:cloudflare` を使います。GitHub ActionsではPRと `main` へのpush時にファイルサイズとサイト内参照を検査します。

## 広告

移行前のサイトと同じGoogle AdSenseのパブリッシャーID・広告枠を使用します。ビルド変数 `SITE_ENV=production` の `main` ビルドのみ広告枠を生成し、広告の読み込みは `it.stu345.com` 上に限定します。`workers.dev` やPRプレビューでは広告を配信しません。

広告の表示と `ads.txt` の状態はAdSense管理画面でも確認してください。アクセス解析には元サイトと同じGA4測定IDを使用し、本番ドメインでのみ読み込みます。
