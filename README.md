# MathCanvas

中学数学と高校数学Ⅰ・Ⅱ・Ⅲ・A・B・Cの学習サイトです。問題のどこに注目し、なぜその一手を選ぶのかを、式・図・短い説明で示します。

- [教材ごとの着眼点](CURRICULUM_LEARNING_REVIEW.md) と [制作・点検の基準](EDITORIAL_PRINCIPLES.md)
- [つまずいたところまで戻る仕組み](PREREQUISITE_SYSTEM.md) と [改訂前の学習記録の扱い](ASSESSMENT_CHANGES.md)
- [読み込み・復習・図の設計](DESIGN_REVIEW.md) と [検査結果・再現手順](MATHCANVAS_QA.md)

## 手元で確認する

Node.js 22.13以降、pnpm 10を使います。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

変更後は `pnpm test`、`pnpm exec tsc --noEmit`、`pnpm lint`、`pnpm build` を実行します。

## GitHub Pagesでの公開と更新

[公開用の設定とビルド手順](GITHUB_PAGES.md) に沿って `/Math-site/` で確認します。教材ごとのデータや図を含む `dist/client` は、`node scripts/check-pages.mjs` まで完了した状態で使用します。`main` にマージすると公開用のワークフローが動きます。
