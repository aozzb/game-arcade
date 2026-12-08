// Edit this list to add, remove or fix games.
// If url is null, the card opens a web search for the game instead.
// cat must be one of: words, geo, trivia, logic, fun
window.GAMES = [
  // Words
  { id: "wordle", name: "Wordle", cat: "words", url: "https://www.nytimes.com/games/wordle/index.html" },
  { id: "connections", name: "Connections", cat: "words", url: "https://www.nytimes.com/games/connections" },
  { id: "strands", name: "Strands", cat: "words", url: "https://www.nytimes.com/games/strands" },
  { id: "crossword", name: "Crossword", cat: "words", url: "https://www.nytimes.com/crosswords/game/daily" },
  { id: "mini", name: "Mini Crossword", cat: "words", url: "https://www.nytimes.com/crosswords/game/mini" },
  { id: "minutecryptic", name: "Minute Cryptic", cat: "words", url: "https://www.minutecryptic.com" },
  { id: "contexto", name: "Contexto", cat: "words", url: "https://contexto.me" },
  { id: "poople", name: "Poople", cat: "words", url: "https://poople.io" },
  { id: "unwordle", name: "Unwordle", cat: "words", url: null },
  { id: "quordle", name: "Quordle", cat: "words", url: "https://www.merriam-webster.com/games/quordle/" },
  { id: "duotrigordle", name: "Duotrigordle", cat: "words", url: "https://duotrigordle.com" },
  { id: "chainle", name: "Chainle", cat: "words", url: null },
  { id: "fibble", name: "Fibble", cat: "words", url: null },
  { id: "categories", name: "Categories", cat: "words", url: null },
  { id: "pissle", name: "Pissle", cat: "words", url: null },
  { id: "larple", name: "Larple", cat: "words", url: null },

  // Geography & places
  { id: "globle", name: "Globle", cat: "geo", url: "https://globle-game.com" },
  { id: "flagle", name: "Flagle", cat: "geo", url: "https://www.flagle.io" },
  { id: "terradle", name: "Terradle", cat: "geo", url: null },
  { id: "travle", name: "Travle", cat: "geo", url: "https://travle.earth" },
  { id: "maptap", name: "Maptap", cat: "geo", url: "https://maptap.gg" },
  { id: "ethnoguessr", name: "EthnoGuessr", cat: "geo", url: "https://ethnoguessr.com" },
  { id: "farflung", name: "Farflung", cat: "geo", url: null },
  { id: "magnitudle", name: "Magnitudle", cat: "geo", url: null },

  // Trivia, prices & numbers
  { id: "krillion", name: "Krillion", cat: "trivia", url: "https://krillion.io" },
  { id: "noillirk", name: "Noillirk", cat: "trivia", url: null },
  { id: "spotle", name: "Spotle", cat: "trivia", url: "https://spotle.io" },
  { id: "brandle", name: "Brandle", cat: "trivia", url: null },
  { id: "pricepoint", name: "Pricepoint", cat: "trivia", url: null },
  { id: "costcodle", name: "Costcodle", cat: "trivia", url: "https://costcodle.com" },
  { id: "metazooa", name: "Metazooa", cat: "trivia", url: "https://metazooa.com" },
  { id: "feetle", name: "Feetle", cat: "trivia", url: null },
  { id: "jeffgoldblumle", name: "Jeffgoldblumle", cat: "trivia", url: null },
  { id: "verityle", name: "Verityle", cat: "trivia", url: null },
  { id: "playfineprint", name: "Fine Print", cat: "trivia", url: null },
  { id: "dsmdle", name: "DSMdle", cat: "trivia", url: null },

  // Logic & games-about-games
  { id: "murdle", name: "Murdle", cat: "logic", url: "https://murdle.com" },
  { id: "chess", name: "Chess Puzzle", cat: "logic", url: "https://www.chess.com/daily-chess-puzzle" },
  { id: "pokedoku", name: "Pokedoku", cat: "logic", url: "https://pokedoku.com" },
  { id: "loldle", name: "LoLdle", cat: "logic", url: "https://loldle.net" },
  { id: "genshidle", name: "Genshindle", cat: "logic", url: null },
  { id: "minecraftdle", name: "Minecraftdle", cat: "logic", url: null },
  { id: "squirtle", name: "Squirdle", cat: "logic", url: null },
  { id: "horsle", name: "Horsle", cat: "logic", url: null },
  { id: "rngdle", name: "RNGdle", cat: "logic", url: null },

  // Just for fun
  { id: "enclosehorse", name: "Enclose Horse", cat: "fun", url: "https://enclose.horse" },
  { id: "boredbutton", name: "Bored Button", cat: "fun", url: "https://www.boredbutton.com" }
];

window.CATEGORIES = {
  all: "All",
  words: "Words",
  geo: "Geography",
  trivia: "Trivia",
  logic: "Logic",
  fun: "Fun"
};
