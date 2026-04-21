# ⚔ SV戦績管理

シャドウバース: World Beyond (WB) の対戦結果を記録・集計するデスクトップアプリです。

![App Screenshot](screenshot.png)

---

## 機能

- 対戦結果の記録（相手デッキ・勝敗・先攻後攻・敗因・メモ）
- 戦績一覧の表示・フィルタリング（日付・デッキ・クラス・勝敗など）
- 集計・分析（相手デッキ別勝率・日別勝率・先後別勝率・敗因分析）
- デッキ情報の管理（自分のデッキ・相手デッキをクラス別に登録）
- CSVエクスポート（Googleスプレッドシート・Excel対応）
- データはローカルに保存（インターネット接続不要）

---

## 動作環境

- Windows 10 / 11
- Node.js v18以上

---

## インストール・起動方法

### 1. Node.jsをインストールする

[https://nodejs.org/](https://nodejs.org/) から **LTS版** をダウンロードしてインストールしてください。

### 2. このリポジトリをダウンロードする

```bash
git clone https://github.com/eggpenguin/shadowverce-record.git
cd shadowverce-record
```

GitをインストールしていないかたはGitHubページの「Code → Download ZIP」からZIPでダウンロードして解凍してもOKです。

### 3. 依存パッケージをインストールする

```bash
npm install
```

### 4. アプリを起動する

```bash
npm start
```

---

## exeファイルとしてビルドする場合

インストーラー（.exe）を生成したい場合は以下を実行してください。

```bash
npx electron-builder --win --x64
```

`dist` フォルダに `SV戦績管理 Setup 1.0.0.exe` が生成されます。これをダブルクリックするとPCにインストールできます。

---

## データの保存場所

対戦データは以下のフォルダにJSONファイルとして保存されます。

```
C:\Users\{ユーザー名}\AppData\Roaming\SV戦績管理\
```

バックアップしたい場合はこのフォルダをコピーしてください。

---

## 使用技術

- [Electron](https://www.electronjs.org/)
- HTML / CSS / JavaScript
