const fs = require('fs')
const path = require('path')
const vscode = require('vscode')

const LAST_VERSION_KEY = 'lastRefreshedVersion'

function activate(context) {
  if (process.platform !== 'win32') {
    return
  }

  const lastVersion = context.globalState.get(LAST_VERSION_KEY)
  if (lastVersion === vscode.version) {
    return
  }

  // Each VS Code version lives in its own folder, and Windows only rereads the tile manifest
  // (Code.VisualElementsManifest.xml) when the Start menu shortcut changes.
  const shortcutPath = path.join(
    process.env.APPDATA,
    'Microsoft',
    'Windows',
    'Start Menu',
    'Programs',
    'Visual Studio Code',
    'Visual Studio Code.lnk'
  )

  try {
    const now = new Date()
    fs.utimesSync(shortcutPath, now, now)
    context.globalState.update(LAST_VERSION_KEY, vscode.version)
  } catch (error) {
    console.error(`Refresh Start Menu Icon: could not touch ${shortcutPath}`, error)
  }
}

function deactivate() {}

module.exports = { activate, deactivate }
