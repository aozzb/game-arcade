// Edit this list to add, remove or fix games.
// If url is null, the card opens a web search for the game instead.
// cat must be one of: words, geo, trivia, logic, fun
window.GAMES = [
  // Words
  { id: "wordle", name: "Wordle", emoji: "🟩", cat: "words", url: "https://www.nytimes.com/games/wordle/index.html" },
  { id: "connections", name: "Connections", emoji: "🔗", cat: "words", url: "https://www.nytimes.com/games/connections" },
  { id: "strands", name: "Strands", emoji: "🧵", cat: "words", url: "https://www.nytimes.com/games/strands" },
  { id: "crossword", name: "Crossword", emoji: "📰", cat: "words", url: "https://www.nytimes.com/crosswords/game/daily" },
  { id: "mini", name: "Mini Crossword", emoji: "🔲", cat: "words", url: "https://www.nytimes.com/crosswords/game/mini" },
  { id: "minutecryptic", name: "Minute Cryptic", emoji: "⏱️", cat: "words", url: "https://www.minutecryptic.com" },
  { id: "contexto", name: "Contexto", emoji: "🧠", cat: "words", url: "https://contexto.me" },
  { id: "poople", name: "Poople", emoji: "💩", cat: "words", url: "https://poople.io" },
  { id: "unwordle", name: "Unwordle", emoji: "🔄", cat: "words", url: null },
  { id: "quordle", name: "Quordle", emoji: "4️⃣", cat: "words", url: "https://www.merriam-webster.com/games/quordle/" },
  { id: "duotrigordle", name: "Duotrigordle", emoji: "🤯", cat: "words", url: "https://duotrigordle.com" },
  { id: "chainle", name: "Chainle", emoji: "⛓️", cat: "words", url: null },
  { id: "fibble", name: "Fibble", emoji: "🤥", cat: "words", url: null },
  { id: "categories", name: "Categories", emoji: "🗂️", cat: "words", url: null },
  { id: "pissle", name: "Pissle", emoji: "💛", cat: "words", url: null },
  { id: "larple", name: "Larple", emoji: "🎭", cat: "words", url: null },

  // Geography & places
  { id: "globle", name: "Globle", emoji: "🌍", cat: "geo", url: "https://globle-game.com" },
  { id: "flagle", name: "Flagle", emoji: "🚩", cat: "geo", url: "https://www.flagle.io" },
  { id: "terradle", name: "Terradle", emoji: "🗺️", cat: "geo", url: null },
  { id: "travle", name: "Travle", emoji: "🧭", cat: "geo", url: "https://travle.earth" },
  { id: "maptap", name: "Maptap", emoji: "📍", cat: "geo", url: "https://maptap.gg" },
  { id: "ethnoguessr", name: "EthnoGuessr", emoji: "🧑‍🤝‍🧑", cat: "geo", url: "https://ethnoguessr.com" },
  { id: "farflung", name: "Farflung", emoji: "✈️", cat: "geo", url: null },
  { id: "magnitudle", name: "Magnitudle", emoji: "📏", cat: "geo", url: null },

  // Trivia, prices & numbers
  { id: "krillion", name: "Krillion", emoji: "🦐", cat: "trivia", url: "https://krillion.io" },
  { id: "noillirk", name: "Noillirk", emoji: "🐟", cat: "trivia", url: null },
  { id: "spotle", name: "Spotle", emoji: "🎵", cat: "trivia", url: "https://spotle.io" },
  { id: "brandle", name: "Brandle", emoji: "🏷️", cat: "trivia", url: null },
  { id: "pricepoint", name: "Pricepoint", emoji: "💲", cat: "trivia", url: null },
  { id: "costcodle", name: "Costcodle", emoji: "🛒", cat: "trivia", url: "https://costcodle.com" },
  { id: "metazooa", name: "Metazooa", emoji: "🦓", cat: "trivia", url: "https://metazooa.com" },
  { id: "feetle", name: "Feetle", emoji: "🦶", cat: "trivia", url: null },
  { id: "jeffgoldblumle", name: "Jeffgoldblumle", emoji: "🦖", cat: "trivia", url: null },
  { id: "verityle", name: "Verityle", emoji: "✅", cat: "trivia", url: null },
  { id: "playfineprint", name: "Fine Print", emoji: "🔍", cat: "trivia", url: null },
  { id: "dsmdle", name: "DSMdle", emoji: "📘", cat: "trivia", url: null },

  // Logic & games-about-games
  { id: "murdle", name: "Murdle", emoji: "🕵️", cat: "logic", url: "https://murdle.com" },
  { id: "chess", name: "Chess Puzzle", emoji: "♟️", cat: "logic", url: "https://www.chess.com/daily-chess-puzzle" },
  { id: "pokedoku", name: "Pokedoku", emoji: "🔴", cat: "logic", url: "https://pokedoku.com" },
  { id: "loldle", name: "LoLdle", emoji: "⚔️", cat: "logic", url: "https://loldle.net" },
  { id: "genshidle", name: "Genshindle", emoji: "✨", cat: "logic", url: null },
  { id: "minecraftdle", name: "Minecraftdle", emoji: "⛏️", cat: "logic", url: null },
  { id: "squirtle", name: "Squirdle", emoji: "🐢", cat: "logic", url: null },
  { id: "horsle", name: "Horsle", emoji: "🐴", cat: "logic", url: null },
  { id: "rngdle", name: "RNGdle", emoji: "🎲", cat: "logic", url: null },

  // Just for fun
  { id: "enclosehorse", name: "Enclose Horse", emoji: "🐎", cat: "fun", url: "https://enclose.horse" },
  { id: "boredbutton", name: "Bored Button", emoji: "🔘", cat: "fun", url: "https://www.boredbutton.com" }
];

window.CATEGORIES = {
  all: "All",
  words: "Words",
  geo: "Geography",
  trivia: "Trivia",
  logic: "Logic",
  fun: "Fun"
};
