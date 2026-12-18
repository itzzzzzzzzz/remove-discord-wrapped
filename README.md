# remove-discord-wrapped

Script I made for removing this fuck ass Wrapped so you can see your activities again.

Checkpoint 2026 (Discord's "Wrapped") adds a card to your profile popout, and on some accounts the same update also hides your activity there (Spotify, games and so on). This turns both off again.

It doesn't hide anything with CSS. It flips the experiments behind it on your client, so Discord just doesn't render the card anymore and shows your activity like before.

## How to use

**Desktop app**

1. Close Discord completely, also from the tray.
2. Open `%APPDATA%\discord\settings.json` and add this inside the braces (watch the comma):
   ```
   "DANGEROUS_ENABLE_DEVTOOLS_ONLY_ENABLE_IF_YOU_KNOW_WHAT_YOURE_DOING": true
   ```
3. Start Discord, press `Ctrl+Shift+I` and open the Console tab.
4. Paste everything from `remove-wrapped.js` and press Enter. If it won't let you paste, type `allow pasting` first.

**Browser**

Same thing on discord.com/app, just open the console with F12.

Discord saves these overrides, so it should stay off after a restart. If it comes back after an update, run it again.

## Undo

Paste `undo.js` the same way.

## Notes

- Only changes your own client. Other people still see whatever Discord shows them.
- The experiment names are from the December 2026 build. If Discord renames them, this stops working.
- Messing with the client is technically against Discord's ToS. Use it at your own risk.
