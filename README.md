# AngularでExcelファイルを読み込み、データを書き込み、保存をするサンプル

テンプレート用の Excel ファイル (`TemplateBook1.xlsx`) を読み込み、必要なデータを書き込んで、Excel ファイルとして保存するサンプルです。
`input type="file"` で選択した Excel ファイルを、Ignite UI for Angular の Excel ライブラリ (`igniteui-angular-excel`) の `Workbook` として読み込みます。
読み込んだブックの指定したセルにデータを書き込み、`file-saver` でダウンロードさせています。

詳しい解説は、KB 記事「[AngularでExcelファイルを読み込み、データを書き込み、保存をするサンプル](https://kb.jp.infragistics.com/?p=3886)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): Excel ファイルを選択する `input type="file"` を配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): `change` イベントのハンドラー `changeFile()` で、Excel ファイルの読み込み、データの書き込み、保存を行っています。
- [src/app/ExcelUtility.ts](src/app/ExcelUtility.ts): `Workbook` の読み込みと保存を行うユーティリティークラスです。
- [TemplateBook1.xlsx](TemplateBook1.xlsx): 動作確認に使えるテンプレート用の Excel ファイルです。画面でこのファイルを選択すると、`TaskProgress.xlsx` が保存されます。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
