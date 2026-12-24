# F.C.DIEGO website

Next.js製のサークルサイトです。`feature/backend`には、お知らせ一覧・詳細と管理画面を実装しています。

## 今回の調整

- mainのフォント・罫線中心のデザインを取り込み、お知らせ・管理画面も統一。
- 画像はJPEG / PNG / WebPの3MBまで。選択時と保存時に同じルールで検証。
- Server Actionsの送信上限は4MB。Vercelの通常上限内に、フォーム本文と送信データの余裕を確保。
- 掲載日は保存・入力・表示とも日本時間で扱う。
- 画像削除は保存前に取り消し可能。差し替え画像の選択にも対応。
- お知らせの読込に失敗した場合は、再試行・Instagram・ホームへの導線を表示。

DBのスキーマ・マイグレーション・既存データ・Supabaseの設定は変更していません。

## DBに接続しない検証

PowerShellでの例です。Prismaのコード生成は行いますが、DBへの接続やマイグレーションは実行しません。

```powershell
npm ci --ignore-scripts
$env:DATABASE_URL = $null
$env:DIRECT_URL = 'postgresql://unused:unused@127.0.0.1:1/unused'
npx prisma generate
npm test
npm run lint
npm run build
```

`npm test`は、タイムゾーン・不正な日付・画像サイズ・画像削除の取消・読込失敗の案内をDB非接続で確認します。

## ローカル表示

```powershell
npm run dev -- --port 3003
```

- `/news`：お知らせ一覧。DB設定がなければ読込失敗の案内を表示。
- `/news/1`：記事の詳細。DB設定がなければ同様に案内を表示。
- `/admin/login`：管理者ログイン。

通常運用で使用する環境変数名は`.env.example`を参照してください。管理画面や保存・アップロードの実接続確認は、別途利用可能な検証環境がある場合に行ってください。
