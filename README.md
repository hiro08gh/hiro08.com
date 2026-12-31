# hiro08.com

<img width="873" height="764" alt="hiro08.com のサイトイメージ" src="https://github.com/user-attachments/assets/88f69fb2-2a55-4a65-b87e-5c79e6da8c27" />

## 開発

Astro と React で公開ページとサイトマップを静的生成します。下書きプレビューとその開始・解除 API のみ Node.js で動的に処理します。
pnpm と Volta では Node.js 24.18.0 を指定しています。

1. `pnpm install` で依存関係をインストールします。
2. `.env.sample` を参考に `.env.local` に microCMS の `SERVICE_DOMAIN` と `API_KEY` を設定します。下書きプレビューを使う場合は `SECRET` も設定します。
3. `pnpm dev` で開発サーバーを起動します。

## 本番環境

`pnpm check` で型を確認し、`pnpm build` でビルドします。
ビルド時には microCMS の接続情報が必要です。記事や Zenn の更新を反映するには再ビルドして再デプロイします。

公開ページのみなら `dist/client/` を静的配信できます。プレビューも使う場合は実行環境に上記の環境変数を設定し、`pnpm start` で Node.js サーバーを起動します。
必要に応じて `HOST` と `PORT` を指定します。

microCMS のプレビュー先は `/api/draft?contentId={CONTENT_ID}&draftKey={DRAFT_KEY}&secret=設定したSECRETの値` です。本番では HTTPS を使用します。
