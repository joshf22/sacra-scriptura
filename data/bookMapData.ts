export type BookMapData = {
  primaryPlaces?: string[];
  secondaryPlaces?: string[];
  routes?: string[];
  regions?: string[];
};

export const bookMapData: Record<string, BookMapData> = {
  Genesis: {
    primaryPlaces: ["ur", "haran", "bethel", "hebron", "egypt"],
    secondaryPlaces: ["ararat", "babylon"],
    routes: ["abraham-migration"],
    regions: ["mesopotamia", "canaan", "egypt", "ararat"],
  },
  Exodus: {
    primaryPlaces: ["egypt", "sinai", "kadesh-barnea"],
    secondaryPlaces: ["jericho"],
    routes: ["exodus-route"],
    regions: ["egypt", "sinai", "wilderness", "canaan", "moab"],
  },
  Leviticus: {
    primaryPlaces: ["sinai"],
    regions: ["sinai", "wilderness"],
  },
  Numbers: {
    primaryPlaces: ["sinai", "kadesh-barnea", "jericho"],
    secondaryPlaces: ["moab"],
    routes: ["exodus-route"],
    regions: ["sinai", "wilderness", "moab"],
  },
  Deuteronomy: {
    primaryPlaces: ["jericho"],
    secondaryPlaces: ["moab"],
    routes: ["exodus-route"],
    regions: ["moab", "wilderness"],
  },
  Joshua: {
    primaryPlaces: ["jericho", "shechem", "bethel", "hebron"],
    secondaryPlaces: ["jerusalem"],
    regions: ["canaan", "israel"],
  },
  Judges: {
    primaryPlaces: ["shechem", "bethel", "hebron"],
    secondaryPlaces: ["samaria", "jerusalem"],
    regions: ["israel", "judah", "philistia"],
  },
  Ruth: {
    primaryPlaces: ["bethlehem"],
    secondaryPlaces: ["hebron"],
    regions: ["judah"],
  },
  "1 Samuel": {
    primaryPlaces: ["bethlehem", "hebron", "jerusalem"],
    secondaryPlaces: ["philistia"],
    regions: ["israel", "judah", "philistia"],
  },
  "2 Samuel": {
    primaryPlaces: ["hebron", "jerusalem", "bethlehem"],
    regions: ["israel", "judah"],
  },
  "1 Kings": {
    primaryPlaces: ["jerusalem", "samaria"],
    secondaryPlaces: ["tyre", "sidon"],
    regions: ["israel", "judah"],
  },
  "2 Kings": {
    primaryPlaces: ["jerusalem", "samaria", "babylon"],
    secondaryPlaces: ["damascus"],
    regions: ["israel", "judah", "babylon"],
  },
  "1 Chronicles": {
    primaryPlaces: ["jerusalem", "hebron"],
    secondaryPlaces: ["bethlehem"],
    regions: ["judah"],
  },
  "2 Chronicles": {
    primaryPlaces: ["jerusalem", "babylon"],
    regions: ["judah", "babylon"],
  },
  Ezra: {
    primaryPlaces: ["babylon", "jerusalem"],
    secondaryPlaces: ["susa"],
    routes: ["return-from-exile"],
    regions: ["babylon", "persia", "judah"],
  },
  Nehemiah: {
    primaryPlaces: ["susa", "jerusalem"],
    routes: ["return-from-exile"],
    regions: ["persia", "judah"],
  },
  Esther: {
    primaryPlaces: ["susa"],
    secondaryPlaces: ["persia"],
    regions: ["persia"],
  },

  Job: {
    primaryPlaces: ["mesopotamia"],
    regions: ["mesopotamia"],
  },
  Psalms: {
    primaryPlaces: ["jerusalem"],
    secondaryPlaces: ["bethlehem"],
    regions: ["judah"],
  },
  Proverbs: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  Ecclesiastes: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  "Song of Solomon": {
    primaryPlaces: ["jerusalem"],
    secondaryPlaces: ["bethlehem"],
    regions: ["judah"],
  },

  Isaiah: {
    primaryPlaces: ["jerusalem"],
    secondaryPlaces: ["damascus"],
    regions: ["judah"],
  },
  Jeremiah: {
    primaryPlaces: ["jerusalem", "babylon"],
    secondaryPlaces: ["egypt"],
    regions: ["judah", "babylon", "egypt"],
  },
  Lamentations: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  Ezekiel: {
    primaryPlaces: ["babylon"],
    regions: ["babylon", "mesopotamia"],
  },
  Daniel: {
    primaryPlaces: ["babylon", "susa"],
    regions: ["babylon", "persia"],
  },
  Hosea: {
    primaryPlaces: ["samaria"],
    secondaryPlaces: ["israel"],
    regions: ["israel"],
  },
  Joel: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  Amos: {
    primaryPlaces: ["samaria"],
    secondaryPlaces: ["jerusalem"],
    regions: ["israel", "judah"],
  },
  Obadiah: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  Jonah: {
    primaryPlaces: ["joppa", "nineveh"],
    routes: ["jonah-route"],
    regions: ["mesopotamia"],
  },
  Micah: {
    primaryPlaces: ["samaria", "jerusalem", "bethlehem"],
    regions: ["israel", "judah"],
  },
  Nahum: {
    primaryPlaces: ["nineveh"],
    regions: ["mesopotamia"],
  },
  Habakkuk: {
    primaryPlaces: ["jerusalem", "babylon"],
    regions: ["judah", "babylon"],
  },
  Zephaniah: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  Haggai: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  Zechariah: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },
  Malachi: {
    primaryPlaces: ["jerusalem"],
    regions: ["judah"],
  },

  Matthew: {
    primaryPlaces: ["bethlehem", "nazareth", "capernaum", "jerusalem"],
    secondaryPlaces: ["galilee", "judea"],
    regions: ["galilee", "judea", "samaria"],
  },
  Mark: {
    primaryPlaces: ["capernaum", "galilee", "jerusalem"],
    secondaryPlaces: ["judea"],
    regions: ["galilee", "judea"],
  },
  Luke: {
    primaryPlaces: ["bethlehem", "nazareth", "capernaum", "jerusalem"],
    secondaryPlaces: ["galilee", "samaria", "judea"],
    regions: ["galilee", "judea", "samaria"],
  },
  John: {
    primaryPlaces: ["capernaum", "jerusalem", "galilee"],
    secondaryPlaces: ["ephesus"],
    regions: ["galilee", "judea"],
  },
  Acts: {
    primaryPlaces: ["jerusalem", "antioch", "ephesus", "corinth", "rome"],
    secondaryPlaces: ["philippi", "thessalonica", "athens", "malta"],
    routes: ["paul-journey-1", "paul-journey-2", "paul-journey-3", "paul-to-rome"],
    regions: ["judea", "asia-minor", "greece", "italy"],
  },

  Romans: {
    primaryPlaces: ["rome"],
    secondaryPlaces: ["corinth"],
    regions: ["italy", "greece"],
  },
  "1 Corinthians": {
    primaryPlaces: ["corinth"],
    secondaryPlaces: ["ephesus"],
    regions: ["greece", "asia-minor"],
  },
  "2 Corinthians": {
    primaryPlaces: ["corinth"],
    secondaryPlaces: ["philippi"],
    regions: ["greece"],
  },
  Galatians: {
    primaryPlaces: ["iconium", "lystra", "derbe"],
    secondaryPlaces: ["antioch"],
    routes: ["paul-journey-1"],
    regions: ["asia-minor"],
  },
  Ephesians: {
    primaryPlaces: ["ephesus"],
    secondaryPlaces: ["rome"],
    regions: ["asia-minor", "italy"],
  },
  Philippians: {
    primaryPlaces: ["philippi"],
    secondaryPlaces: ["rome"],
    regions: ["greece", "italy"],
  },
  Colossians: {
    primaryPlaces: ["colossae"],
    secondaryPlaces: ["laodicea", "ephesus"],
    regions: ["asia-minor"],
  },
  "1 Thessalonians": {
    primaryPlaces: ["thessalonica"],
    secondaryPlaces: ["corinth"],
    regions: ["greece"],
  },
  "2 Thessalonians": {
    primaryPlaces: ["thessalonica"],
    regions: ["greece"],
  },
  "1 Timothy": {
    primaryPlaces: ["ephesus"],
    regions: ["asia-minor"],
  },
  "2 Timothy": {
    primaryPlaces: ["rome", "ephesus"],
    regions: ["italy", "asia-minor"],
  },
  Titus: {
    primaryPlaces: ["crete"],
    secondaryPlaces: ["rome"],
    regions: ["greece", "italy"],
  },
  Philemon: {
    primaryPlaces: ["colossae"],
    secondaryPlaces: ["laodicea"],
    regions: ["asia-minor"],
  },
  Hebrews: {
    primaryPlaces: ["jerusalem"],
    secondaryPlaces: ["rome"],
    regions: ["judea", "italy"],
  },
  James: {
    primaryPlaces: ["jerusalem"],
    regions: ["judea"],
  },
  "1 Peter": {
    primaryPlaces: ["rome"],
    secondaryPlaces: ["asia-minor", "ephesus"],
    regions: ["italy", "asia-minor"],
  },
  "2 Peter": {
    primaryPlaces: ["rome"],
    regions: ["italy"],
  },
  "1 John": {
    primaryPlaces: ["ephesus"],
    regions: ["asia-minor"],
  },
  "2 John": {
    primaryPlaces: ["ephesus"],
    regions: ["asia-minor"],
  },
  "3 John": {
    primaryPlaces: ["ephesus"],
    regions: ["asia-minor"],
  },
  Jude: {
    primaryPlaces: ["jerusalem"],
    regions: ["judea"],
  },
  Revelation: {
    primaryPlaces: ["patmos"],
    secondaryPlaces: [
      "ephesus",
      "smyrna",
      "pergamum",
      "thyatira",
      "sardis",
      "philadelphia",
      "laodicea",
    ],
    routes: ["john-exile"],
    regions: ["asia-minor"],
  },

  Tobit: {
    primaryPlaces: ["nineveh"],
    regions: ["mesopotamia"],
  },
  Judith: {
    primaryPlaces: ["jerusalem"],
    regions: ["judea"],
  },
  Wisdom: {
    primaryPlaces: ["alexandria"],
    regions: ["alexandria", "egypt"],
  },
  Sirach: {
    primaryPlaces: ["jerusalem"],
    regions: ["judea"],
  },
  Baruch: {
    primaryPlaces: ["babylon", "jerusalem"],
    regions: ["babylon", "judah"],
  },
  "1 Maccabees": {
    primaryPlaces: ["jerusalem"],
    secondaryPlaces: ["judea"],
    regions: ["judea", "seleucid"],
  },
  "2 Maccabees": {
    primaryPlaces: ["jerusalem"],
    secondaryPlaces: ["judea"],
    regions: ["judea", "seleucid"],
  },
  "3 Maccabees": {
    primaryPlaces: ["alexandria"],
    secondaryPlaces: ["egypt"],
    regions: ["alexandria", "egypt"],
  },
};