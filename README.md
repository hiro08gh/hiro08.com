# hiro08.com

<img width="873" height="764" alt="hiro08.com のサイトイメージ" src="https://github.com/user-attachments/assets/88f69fb2-2a55-4a65-b87e-5c79e6da8c27" />

## 開発

Astro と React で公開ページとサイトマップを静的生成します。下書きプレビューとその開始・解除 API のみ Cloudflare Workers で動的に処理します。
pnpm と Volta では Node.js 24.18.0 を指定しています。

1. `pnpm install` で依存関係をインストールします。
2. `.env.sample` を参考に `.env.local` に microCMS の `SERVICE_DOMAIN` と `API_KEY` を設定します。下書きプレビューを使う場合は `SECRET` も設定します。
3. `pnpm dev` で開発サーバーを起動します。

## Cloudflare Workers へのデプロイ

Worker 名は `cloudflare.config.ts` の `hiro08-com` です。公開ページとサイトマップはビルド時に生成するため、記事や Zenn の更新後は再デプロイしてください。

1. ビルド環境に `SERVICE_DOMAIN` と `API_KEY` を設定します。ローカルでは開発用の `.env.local` を使用できます。
2. `pnpm generate-types` と `pnpm check` で型を確認します。
3. `pnpm build` の後、`pnpm start` でローカルプレビュー、`pnpm exec cf deploy --prebuilt --dry-run` で公開前の確認ができます。
4. `pnpm exec cf login` で Cloudflare にログインします。
5. 初回は Git 管理外の `.env.production.local` に本番用の `SERVICE_DOMAIN`、`API_KEY`、下書き認証用のランダムな `SECRET` の3項目だけを記載します。`pnpm run deploy --secrets-file .env.production.local` でビルドし、Worker にシークレットを登録して公開します。登録後は `pnpm run deploy` で更新できます。

独自ドメインは Cloudflare ダッシュボードの Worker 設定から追加します。
microCMS のプレビュー先は `/api/draft?contentId={CONTENT_ID}&draftKey={DRAFT_KEY}&secret=設定したSECRETの値` です。本番では HTTPS を使用します。
