export type Filter = "all" | "protestant" | "catholic" | "orthodox";

export type Book = {
  title: string;
  protestant: boolean;
  catholic: boolean;
  orthodox: boolean;
  height: string;
  width: string;
  spine: string;
  border: string;
  text: string;
  accent: string;
  symbol: string;
  category: string;
  section: string;
  shelf: 1 | 2;
  traditionalAuthor: string;
  dateWritten: string;
  placeWritten: string;
  audience: string;
  summary: string;
  historicalContext: string;
  keyDoctrines: string[];
  keyThemes: string[];
  majorFigures: string[];
};

export const books: Book[] = [
  {
    title: "Genesis",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-56",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#5f4632,#4c3525,#3d291d)]",
    border: "border-[#2e1f15]",
    text: "text-[#ead8ae]",
    accent: "bg-[#b79558]",
    symbol: "✦",
    category: "Pentateuch",
    section: "Pentateuch",
    shelf: 1,
    traditionalAuthor: "Moses",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    placeWritten: "Traditionally associated with Sinai / the wilderness",
    audience: "Israel",
    summary:
      "Genesis recounts creation, the fall, the flood, the nations, and the patriarchal history of Abraham, Isaac, Jacob, and Joseph.",
    historicalContext:
      "Genesis lays the foundation of biblical history by establishing the origin of the world, humanity, sin, covenant, and the chosen family through whom God would form Israel.",
    keyDoctrines: ["Creation", "Fall", "Covenant", "Election"],
    keyThemes: ["Beginnings", "Promise", "Blessing", "Genealogy"],
    majorFigures: ["Adam", "Noah", "Abraham", "Isaac", "Jacob", "Joseph"],
  },
  {
    title: "Exodus",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-52",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#6b4d37,#553a27,#432d1f)]",
    border: "border-[#312115]",
    text: "text-[#ead8ae]",
    accent: "bg-[#b79558]",
    symbol: "✦",
    category: "Pentateuch",
    section: "Pentateuch",
    shelf: 1,
    traditionalAuthor: "Moses",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    placeWritten: "Traditionally associated with Sinai / the wilderness",
    audience: "Israel",
    summary:
      "Exodus tells of Israel’s deliverance from Egypt, the covenant at Sinai, the giving of the law, and the construction of the tabernacle.",
    historicalContext:
      "Exodus is central to Israel’s identity, presenting redemption, covenant, worship, and divine presence as the framework of God’s relationship with His people.",
    keyDoctrines: ["Redemption", "Law", "Covenant", "Worship"],
    keyThemes: ["Deliverance", "Holiness", "Obedience", "Presence of God"],
    majorFigures: ["Moses", "Aaron", "Pharaoh", "Miriam"],
  },
  {
    title: "Psalms",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-60",
    width: "w-[4.5rem]",
    spine: "bg-[linear-gradient(to_bottom,#5a4032,#473126,#39261d)]",
    border: "border-[#2d1e15]",
    text: "text-[#f1dfb7]",
    accent: "bg-[#7d4040]",
    symbol: "❖",
    category: "Wisdom",
    section: "Wisdom",
    shelf: 1,
    traditionalAuthor: "Primarily David, with other inspired contributors",
    dateWritten:
      "Collected across multiple centuries, traditionally rooted in the monarchy",
    placeWritten: "Israel, especially Jerusalem and related worship settings",
    audience: "The people of God in worship",
    summary:
      "Psalms is the inspired hymnbook and prayer book of Scripture, expressing praise, lament, repentance, thanksgiving, wisdom, and messianic hope.",
    historicalContext:
      "The Psalter arose out of Israel’s worship life and became central in temple praise, later remaining foundational in Jewish and Christian devotion.",
    keyDoctrines: ["Worship", "Kingship", "Repentance", "Messianic Hope"],
    keyThemes: ["Praise", "Lament", "Trust", "Deliverance"],
    majorFigures: ["David", "Asaph", "Sons of Korah", "Solomon"],
  },
  {
    title: "Matthew",
    protestant: true,
    catholic: true,
    orthodox: true,
    height: "h-52",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#603f33,#4d3026,#40261d)]",
    border: "border-[#2f1f16]",
    text: "text-[#f1dfb7]",
    accent: "bg-[#8d3131]",
    symbol: "✠",
    category: "Gospels",
    section: "Gospels",
    shelf: 1,
    traditionalAuthor: "Matthew the Apostle",
    dateWritten: "Traditionally placed in the first century AD",
    placeWritten:
      "Traditionally uncertain; often associated with a Jewish-Christian setting",
    audience:
      "Especially Jewish Christians, though intended for the whole Church",
    summary:
      "Matthew presents Jesus Christ as the promised Messiah, the Son of David, and the fulfillment of the Law and the Prophets.",
    historicalContext:
      "Matthew emphasizes continuity between the Old Testament and Christ, repeatedly highlighting fulfilled prophecy and the kingdom of heaven.",
    keyDoctrines: [
      "Messiahship of Christ",
      "Kingdom of Heaven",
      "Fulfillment",
      "Discipleship",
    ],
    keyThemes: ["Fulfillment", "Teaching", "Kingship", "Judgment"],
    majorFigures: ["Jesus", "John the Baptist", "Peter", "Joseph", "Mary"],
  },
  {
    title: "Tobit",
    protestant: false,
    catholic: true,
    orthodox: true,
    height: "h-48",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#7a5538,#65452d,#563822)]",
    border: "border-[#3a2818]",
    text: "text-[#edd9ad]",
    accent: "bg-[#8a6a31]",
    symbol: "◆",
    category: "Historical",
    section: "Historical",
    shelf: 2,
    traditionalAuthor:
      "Traditionally associated with Tobit / Tobiah narrative tradition",
    dateWritten: "Traditionally ancient; exact date uncertain",
    placeWritten: "Associated with the Assyrian exile setting",
    audience: "The covenant people in dispersion",
    summary:
      "Tobit recounts a story of faithfulness, almsgiving, prayer, angelic help, and divine providence among Israelites living in exile.",
    historicalContext:
      "The book reflects the piety of God’s people in exile and emphasizes fidelity, mercy, marriage, and trust in divine guidance.",
    keyDoctrines: ["Providence", "Prayer", "Almsgiving", "Angelology"],
    keyThemes: ["Faithfulness", "Mercy", "Family", "Exile"],
    majorFigures: ["Tobit", "Tobiah", "Sarah", "Raphael"],
  },
  {
    title: "Judith",
    protestant: false,
    catholic: true,
    orthodox: true,
    height: "h-52",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#845a3b,#6b4930,#593a25)]",
    border: "border-[#3b2818]",
    text: "text-[#edd9ad]",
    accent: "bg-[#8a6a31]",
    symbol: "◆",
    category: "Historical",
    section: "Historical",
    shelf: 2,
    traditionalAuthor: "Traditional authorship uncertain",
    dateWritten: "Traditionally ancient; exact date uncertain",
    placeWritten: "Jewish setting under foreign oppression",
    audience: "The covenant people facing oppression",
    summary:
      "Judith tells of a devout and courageous woman through whom God delivers His people from a powerful enemy.",
    historicalContext:
      "The book highlights fidelity, courage, and the sovereignty of God in preserving His people through unexpected means.",
    keyDoctrines: ["Providence", "Deliverance", "Faithfulness"],
    keyThemes: ["Courage", "Piety", "Victory", "Divine Help"],
    majorFigures: ["Judith", "Holofernes"],
  },
  {
    title: "3 Macc",
    protestant: false,
    catholic: false,
    orthodox: true,
    height: "h-50",
    width: "w-16",
    spine: "bg-[linear-gradient(to_bottom,#6f4030,#5a3427,#4b2a20)]",
    border: "border-[#331d15]",
    text: "text-[#f0dcaf]",
    accent: "bg-[#47686a]",
    symbol: "▲",
    category: "Historical",
    section: "Historical",
    shelf: 2,
    traditionalAuthor: "Traditional authorship uncertain",
    dateWritten: "Ancient Jewish composition; exact date uncertain",
    placeWritten: "Associated with Hellenistic Jewish context, likely Egypt",
    audience: "Jews under foreign rule",
    summary:
      "3 Maccabees narrates a deliverance of the Jewish people under persecution and emphasizes God’s preservation of His covenant people.",
    historicalContext:
      "The book reflects the trials of Jews living under Hellenistic power and highlights divine intervention in times of crisis.",
    keyDoctrines: ["Providence", "Deliverance", "Judgment"],
    keyThemes: ["Persecution", "Preservation", "Covenant Identity"],
    majorFigures: ["Ptolemy", "The Jewish people"],
  },
];