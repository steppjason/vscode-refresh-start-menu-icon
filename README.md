# Refresh Start Menu Icon

A tiny VS Code extension for Windows that stops the VS Code Start menu tile from turning blank after an update.

## Why the tile goes blank

The VS Code user installer puts each version in its own hash-named folder (for example `c1c08d4bc3\`). The Start tile's image comes from `Code.VisualElementsManifest.xml`, which points into that folder. Windows caches the manifest and only reads it again when the Start menu shortcut changes. After an update the old folder is deleted, the cached image path no longer exists, and the tile is blank.

## What the extension does

Each time VS Code finishes starting, it compares the running VS Code version with the last version it saw. When they differ, it updates the timestamp of the `Visual Studio Code.lnk` Start menu shortcut, so Windows rereads the manifest and rebuilds the tile. Otherwise it does nothing. It only runs on Windows.

## Install

```powershell
npm run package
npm run install-local
```

Then restart VS Code. To remove it, uninstall "Refresh Start Menu Icon" from the Extensions view.
