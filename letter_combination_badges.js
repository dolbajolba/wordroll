window.WORDROLL_BADGE_CONFIG = {
  "system": "Letter Combination Badges",
  "max_letters_per_roll": 4,
  "reward_currency": "points",
  "badges": [
    {
      "name": "Double Trouble",
      "rarity": "Common",
      "requirement": "At least one letter appears exactly twice.",
      "pattern": null,
      "points": 5
    },
    {
      "name": "Twins",
      "rarity": "Common",
      "requirement": "The first two letters are identical.",
      "pattern": "AABC",
      "points": 10
    },
    {
      "name": "Triple Threat",
      "rarity": "Common",
      "requirement": "Three letters are identical.",
      "pattern": "AAAB",
      "points": 25
    },
    {
      "name": "Vowel Power",
      "rarity": "Common",
      "requirement": "Contains exactly or at least two vowels.",
      "pattern": null,
      "points": 10
    },
    {
      "name": "No Vowels",
      "rarity": "Common",
      "requirement": "All four letters are consonants.",
      "pattern": null,
      "points": 10
    },
    {
      "name": "Alphabetical",
      "rarity": "Common",
      "requirement": "Letters are in strictly ascending alphabetical order.",
      "pattern": "A < B < C < D",
      "points": 20
    },
    {
      "name": "Quad Squad",
      "rarity": "Uncommon",
      "requirement": "All four letters are identical.",
      "pattern": "AAAA",
      "points": 100
    },
    {
      "name": "Mirror",
      "rarity": "Uncommon",
      "requirement": "The first and fourth letters match, and the second and third letters match.",
      "pattern": "ABBA",
      "points": 50
    },
    {
      "name": "Reversed",
      "rarity": "Uncommon",
      "requirement": "Letters are in strictly descending alphabetical order.",
      "pattern": "D > C > B > A",
      "points": 50
    },
    {
      "name": "Perfect Pair",
      "rarity": "Uncommon",
      "requirement": "The first pair matches and the second pair matches; the two pairs are different.",
      "pattern": "AABB",
      "points": 50
    },
    {
      "name": "Alternator",
      "rarity": "Uncommon",
      "requirement": "The first and third letters match, and the second and fourth letters match; the two letters are different.",
      "pattern": "ABAB",
      "points": 75
    },
    {
      "name": "Vowel Heaven",
      "rarity": "Uncommon",
      "requirement": "All four letters are vowels.",
      "pattern": null,
      "points": 100
    },
    {
      "name": "Palindrome",
      "rarity": "Rare",
      "requirement": "The combination reads the same forwards and backwards.",
      "pattern": "ABBA or AXXA",
      "points": 150
    },
    {
      "name": "Alphabet Rush",
      "rarity": "Rare",
      "requirement": "Contains four consecutive letters in ascending alphabetical order.",
      "pattern": "ABCD (consecutive)",
      "points": 200
    },
    {
      "name": "Double Vowel",
      "rarity": "Rare",
      "requirement": "Contains two pairs of identical vowels.",
      "pattern": "AABB (A and B are different vowels)",
      "points": 175
    },
    {
      "name": "Word Hunter",
      "rarity": "Rare",
      "requirement": "Forms a valid four-letter English word.",
      "pattern": null,
      "points": 200
    },
    {
      "name": "Lucky Sequence",
      "rarity": "Rare",
      "requirement": "Letters are four consecutive letters in ascending alphabetical order.",
      "pattern": "ABCD (consecutive)",
      "points": 250
    },
    {
      "name": "Four Horsemen",
      "rarity": "Epic",
      "requirement": "All four letters are different consonants.",
      "pattern": null,
      "points": 500
    },
    {
      "name": "Perfect Balance",
      "rarity": "Epic",
      "requirement": "Contains exactly two vowels and two consonants.",
      "pattern": null,
      "points": 400
    },
    {
      "name": "Double Mirror",
      "rarity": "Epic",
      "requirement": "Has an ABBA pattern where A and B are both vowels and are different.",
      "pattern": "ABBA",
      "points": 600
    },
    {
      "name": "Alphabet Flip",
      "rarity": "Epic",
      "requirement": "Four consecutive letters in descending alphabetical order.",
      "pattern": "DCBA (consecutive)",
      "points": 500
    },
    {
      "name": "THE KING",
      "rarity": "Legendary",
      "requirement": "All four letters are Z.",
      "pattern": "ZZZZ",
      "points": 2500
    },
    {
      "name": "THE BEGINNING",
      "rarity": "Legendary",
      "requirement": "All four letters are A.",
      "pattern": "AAAA",
      "points": 2500
    },
    {
      "name": "Royal Word",
      "rarity": "Legendary",
      "requirement": "Forms a valid four-letter English word.",
      "pattern": null,
      "points": 1500
    },
    {
      "name": "Perfect Harmony",
      "rarity": "Legendary",
      "requirement": "Contains each of the four standard vowels exactly once (A, E, I, O); U is not included.",
      "pattern": null,
      "points": 3000
    },
    {
      "name": "Forbidden",
      "rarity": "Mythical",
      "requirement": "All four letters are X.",
      "pattern": "XXXX",
      "points": 10000
    },
    {
      "name": "The Void",
      "rarity": "Mythical",
      "requirement": "Contains exactly the letters Z, X, Q and J in any order.",
      "pattern": "ZXQJ (any order)",
      "points": 15000
    },
    {
      "name": "Absolute Mirror",
      "rarity": "Mythical",
      "requirement": "Has an ABBA pattern using rare letters; both letters must be among J, Q, X or Z.",
      "pattern": "ABBA",
      "points": 12000
    },
    {
      "name": "26",
      "rarity": "Secret",
      "requirement": "All four letters are Z.",
      "pattern": "ZZZZ",
      "points": 50000
    },
    {
      "name": "The Unthinkable",
      "rarity": "Secret",
      "requirement": "All four letters are Q.",
      "pattern": "QQQQ",
      "points": 100000
    },
    {
      "name": "Jackpot",
      "rarity": "Secret",
      "requirement": "The combination spells LOVE.",
      "pattern": "LOVE",
      "points": 25000
    },
    {
      "name": "Developer's Luck",
      "rarity": "Secret",
      "requirement": "The combination spells GAME.",
      "pattern": "GAME",
      "points": 25000
    }
  ],
  "rules": {
    "multiple_badges_per_roll": true,
    "check_each_badge_independently": true,
    "award_points_on_first_discovery_only": true,
    "save_discovered_badges_permanently": true,
    "note": "Some badges intentionally share conditions (for example, ZZZZ). If a roll matches multiple badge conditions, award all matching badges."
  }
};
