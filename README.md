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
