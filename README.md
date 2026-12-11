# Refresh Start Menu Icon

Stops the VS Code tile in the Windows Start menu from going blank after VS Code updates itself.

If you've pinned VS Code to Start, you may have noticed that after an update the tile is blank instead of showing the VS Code icon. This extension fixes that automatically, so you don't have to unpin and re-pin VS Code after every update.

## Features

- Fixes the blank Start menu tile after each VS Code update.
- Works automatically in the background. There are no commands to run and nothing to configure.
- Does nothing on launches where VS Code hasn't been updated.
- Does nothing on macOS or Linux, so it's safe to keep it in synced settings across machines.

## Requirements

- Windows
- VS Code installed with the **User Installer** (the default download from code.visualstudio.com), so that its Start menu shortcut is in your user profile

## How it works

The VS Code installer puts each version in its own folder, and the Start tile's image comes from a file in that folder. Windows keeps a cached copy of the tile and only reloads it when the Start menu shortcut changes. After an update the old folder is deleted, the cached image no longer exists, and the tile goes blank.

When VS Code starts, the extension checks whether its version has changed since the last time it ran. If it has, it updates the timestamp of the `Visual Studio Code` shortcut in your Start menu, which makes Windows reload the tile with the current icon. It doesn't change the shortcut in any other way.

## Known issues

- The fix runs after VS Code starts, so the tile can still be blank until you open VS Code once after an update.
- System-wide installs of VS Code (the System Installer) put the Start menu shortcut somewhere else, which this extension doesn't touch.

## Feedback

Report problems or suggestions on [GitHub](https://github.com/steppjason/vscode-refresh-start-menu-icon/issues).

## License

[MIT](LICENSE)
