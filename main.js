const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

// データ保存先
const userDataPath = app.getPath('userData');
const dataFilePath = path.join(userDataPath, 'battles.json');
const masterFilePath = path.join(userDataPath, 'master.json');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    titleBarStyle: 'default',
    title: 'SV戦績管理'
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// --- データ読み書きのIPC ---

// 対戦データ読み込み
ipcMain.handle('load-battles', () => {
  try {
    if (fs.existsSync(dataFilePath)) {
      const raw = fs.readFileSync(dataFilePath, 'utf-8');
      return JSON.parse(raw);
    }
    return [];
  } catch (e) {
    return [];
  }
});

// 対戦データ保存
ipcMain.handle('save-battles', (event, battles) => {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(battles, null, 2), 'utf-8');
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

// マスターデータ読み込み
ipcMain.handle('load-master', () => {
  try {
    if (fs.existsSync(masterFilePath)) {
      const raw = fs.readFileSync(masterFilePath, 'utf-8');
      return JSON.parse(raw);
    }
    // デフォルトのマスターデータ
    return getDefaultMaster();
  } catch (e) {
    return getDefaultMaster();
  }
});

// マスターデータ保存
ipcMain.handle('save-master', (event, master) => {
  try {
    fs.writeFileSync(masterFilePath, JSON.stringify(master, null, 2), 'utf-8');
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

// CSVエクスポート
ipcMain.handle('export-csv', async (event, battles) => {
  const { filePath } = await dialog.showSaveDialog({
    title: 'CSVとして保存',
    defaultPath: `戦績_${new Date().toISOString().slice(0,10)}.csv`,
    filters: [{ name: 'CSV', extensions: ['csv'] }]
  });
  if (!filePath) return { success: false };
  try {
    const header = '日付,自分のデッキ,相手クラス,相手デッキ,勝敗,先攻後攻,敗因,メモ\n';
    const rows = battles.map(b =>
      [b.date, b.myDeck, b.opponentClass, b.opponentDeck,
       b.result, b.firstSecond,
       (b.causes || []).join('|'),
       (b.memo || '').replace(/,/g, '、').replace(/\n/g, ' ')
      ].join(',')
    ).join('\n');
    fs.writeFileSync(filePath, '\uFEFF' + header + rows, 'utf-8');
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
});

function getDefaultMaster() {
  return {
    myDecks: ['AFネメシス'],
    classes: ['エルフ', 'ロイヤル', 'ウィッチ', 'ドラゴン', 'ネメシス', 'ビショップ', 'ナイトメア'],
    opponentDecks: {
      'エルフ': ['進化エルフ', 'テンポエルフ', 'リノエルフ'],
      'ロイヤル': ['エンハンスロイヤル', 'アグロロイヤル'],
      'ウィッチ': ['シャムウィッチ'],
      'ドラゴン': ['ディスカドラゴン', 'ランプドラゴン'],
      'ネメシス': ['AFネメシス', '進化ネメシス', '破壊ネメシス'],
      'ビショップ': ['守護ビショップ', 'アミュクレビショップ', 'クキシロビショップ'],
      'ナイトメア': ['アグロナイトメア', 'モードナイトメア', '進化ナイトメア', 'ミルティオナイトメア']
    }
  };
}
