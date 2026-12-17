# IgxCombo 小文字/大文字をフィルター時に区別する

IgxCombo の選択候補をフィルターするときに、大文字と小文字を区別できるようにするサンプルです。
`igx-combo` の `showSearchCaseIcon` プロパティを `true` にすると、検索ボックスに "Aa" アイコンが表示されます。
このアイコンをクリックすると、大文字と小文字を区別するかどうかを切り替えられます。

詳しい解説は、KB 記事「[IgxCombo 小文字/大文字をフィルター時に区別する](https://kb.jp.infragistics.com/?p=4094)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-combo` に `[showSearchCaseIcon]="true"` を指定しています。候補の表示、ヘッダー、フッターはテンプレートで差し替えています。
- [src/app/home/local-data.ts](src/app/home/local-data.ts): 州と地域の候補データです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
