# MathCanvas の GitHub Pages での公開と更新

対象リポジトリは `naoki-kitano/Math-site` です。
公開予定URLは `https://naoki-kitano.github.io/Math-site/` です。
この文書のURL記載だけでは公開完了を意味しません。Actionsの成功と実際のページ表示で確認します。

## 初回設定

GitHubのリポジトリで Settings → Pages → Build and deployment → Source を GitHub Actions に設定します。
`main` ブランチへの pushで `.github/workflows/pages.yml` が実行されます。
既にpush済みなら Actions → Publish MathCanvas → Run workflow から実行できます。
非公開リポジトリでPagesを使えるかはGitHubの契約に依存します。必要な契約変更やリポジトリの公開化は、所有者が確認して決めてください。

## 更新

教材の変更をローカルで確認します。プルリクエストを `main` にマージすると公開処理が始まります。自動検査に合格したものがPagesへ反映されます。
Actionsが失敗した場合、直前の公開版はそのままです。失敗の原因を修正してから再実行してください。

## 手元で公開用ファイルを作る

Node.js 22.13以降とpnpm 10を使用します。依存関係は pnpm-lock.yaml が基準です。

```powershell
pnpm install --frozen-lockfile
pnpm test
pnpm exec tsc --noEmit
pnpm lint
$env:MATHCANVAS_PAGES='1'
$env:NEXT_PUBLIC_SITE_BASE='/Math-site'
pnpm build
node scripts/check-pages.mjs
```

`node scripts/check-pages.mjs` で Pages 用の配置を整えてから、`dist/client` 全体を公開します。サーバー用ファイルやローカル認証情報は公開しません。
設定なしの通常ビルドは従来のSites向けです。

## 教材と図の配信

- `/Math-site/` を起点に学習ページの `.html`、数式フォント、CSS、JavaScript を参照します。`scripts/check-pages.mjs` で全教材の HTML とリンク、各教材のデータを照合します。
- `study-data/` の JSON には教材の内容に応じて変わるファイル名を使います。復習一覧や別の教材への移動で使うため、HTML と同じビルドのものを配置します。
- 冒頭で使う図はビルド時に同じ描画部品から作り、教材のHTMLに含めます。端末の動きの設定によって初めの図が変わる場合は、通常の図と静止画を両方作ります。教材と図は同じ版をまとめてビルドしてください。
- 図の再読込みで使う `.retry.js` も配信物に含めます。通常の表示で必要なファイル、通信が切れたときの復旧手順は [品質確認記録](MATHCANVAS_QA.md) を参照してください。
- 手元で検査する場合は、上のコマンドがすべて完了してから `node scripts/preview-pages.mjs` を実行します。URL は `http://127.0.0.1:3013/Math-site/` です。

## 学習記録

学習記録は利用中のブラウザに保存されます。別の端末や別のドメインに移るときは、元のサイトの「記録」でファイルを書き出し、新しいサイトの「記録」で読み込んでください。

[設問を改訂したときの扱い](ASSESSMENT_CHANGES.md) に沿い、元の正答や日時を残して、新しく問う判断だけを区別します。
