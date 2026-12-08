# Daily Games

A one-page hub that links to all your daily games and tracks what you've played today, plus a streak for each game.

## Edit the games

Everything is in `games.js`. Each game has a name, an emoji, a category and a link.
If `url` is `null`, the card opens a web search for that game instead. Paste the real link once you've found it.

## How tracking works

- Tap a game name to open the game in a new tab. Tick the box to mark it played.
- Streak = number of days in a row you've marked that game. Not playing yet today doesn't break it; missing a whole day does.
- "Day streak" = days in a row you played at least one game. "Perfect days" = days in a row you played every game.
- Data is saved in your browser (localStorage). Use **Export data** to back it up or move it to another device.
