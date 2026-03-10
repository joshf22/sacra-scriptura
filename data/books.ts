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
  shelf: 1 | 2 | 3;
  traditionalAuthor: string;
  dateWritten: string;
  placeWritten: string;
  audience: string;
  summary: string;
  historicalContext: string;
  keyDoctrines: string[];
  keyThemes: string[];
  majorFigures: string[];

  authorshipNotes?: string;
  datingNotes?: string;
  purpose?: string;
  setting?: string;
  structure?: string[];
  keyPassages?: string[];
  canonicalImportance?: string;
  interpretiveNotes?: string;
  liturgicalUse?: string;
  relatedBooks?: string[];
};

const styles = {
  pentateuch: {
    spine: "bg-[linear-gradient(to_bottom,#5f4632,#4c3525,#3d291d)]",
    border: "border-[#2e1f15]",
    text: "text-[#ead8ae]",
    accent: "bg-[#b79558]",
    symbol: "✦",
  },
  historical: {
    spine: "bg-[linear-gradient(to_bottom,#6f4c32,#5a3d29,#472f20)]",
    border: "border-[#312115]",
    text: "text-[#edd9ad]",
    accent: "bg-[#8a6a31]",
    symbol: "◆",
  },
  wisdom: {
    spine: "bg-[linear-gradient(to_bottom,#5a4032,#473126,#39261d)]",
    border: "border-[#2d1e15]",
    text: "text-[#f1dfb7]",
    accent: "bg-[#7d4040]",
    symbol: "❖",
  },
  prophets: {
    spine: "bg-[linear-gradient(to_bottom,#5d3d36,#4a2f2a,#39231f)]",
    border: "border-[#2c1b18]",
    text: "text-[#f0dcc0]",
    accent: "bg-[#8e4b4b]",
    symbol: "✷",
  },
  gospels: {
    spine: "bg-[linear-gradient(to_bottom,#603f33,#4d3026,#40261d)]",
    border: "border-[#2f1f16]",
    text: "text-[#f1dfb7]",
    accent: "bg-[#8d3131]",
    symbol: "✠",
  },
  epistles: {
    spine: "bg-[linear-gradient(to_bottom,#4f3f4f,#403243,#312635)]",
    border: "border-[#241a28]",
    text: "text-[#efe4ff]",
    accent: "bg-[#7b64b1]",
    symbol: "✉",
  },
  apocalypse: {
    spine: "bg-[linear-gradient(to_bottom,#3e2f38,#30242b,#241b21)]",
    border: "border-[#1d161a]",
    text: "text-[#f3e6d2]",
    accent: "bg-[#a56a44]",
    symbol: "☩",
  },
};

function makeBook({
  title,
  protestant,
  catholic,
  orthodox,
  section,
  shelf,
  traditionalAuthor,
  dateWritten,
  placeWritten,
  audience,
  summary,
  historicalContext,
  keyDoctrines,
  keyThemes,
  majorFigures,
  authorshipNotes,
  datingNotes,
  purpose,
  setting,
  structure,
  keyPassages,
  canonicalImportance,
  interpretiveNotes,
  liturgicalUse,
  relatedBooks,
  height = "h-52",
  width = "w-16",
}: {
  title: string;
  protestant: boolean;
  catholic: boolean;
  orthodox: boolean;
  section:
    | "Pentateuch"
    | "Historical"
    | "Wisdom"
    | "Prophets"
    | "Gospels"
    | "Epistles"
    | "Apocalypse";
  shelf: 1 | 2 | 3;
  traditionalAuthor: string;
  dateWritten: string;
  placeWritten: string;
  audience: string;
  summary: string;
  historicalContext: string;
  keyDoctrines: string[];
  keyThemes: string[];
  majorFigures: string[];
  authorshipNotes?: string;
  datingNotes?: string;
  purpose?: string;
  setting?: string;
  structure?: string[];
  keyPassages?: string[];
  canonicalImportance?: string;
  interpretiveNotes?: string;
  liturgicalUse?: string;
  relatedBooks?: string[];
  height?: string;
  width?: string;
}): Book {
  const styleMap = {
    Pentateuch: styles.pentateuch,
    Historical: styles.historical,
    Wisdom: styles.wisdom,
    Prophets: styles.prophets,
    Gospels: styles.gospels,
    Epistles: styles.epistles,
    Apocalypse: styles.apocalypse,
  };

  return {
    title,
    protestant,
    catholic,
    orthodox,
    category: section,
    section,
    shelf,
    height,
    width,
    ...styleMap[section],
    traditionalAuthor,
    dateWritten,
    placeWritten,
    audience,
    summary,
    historicalContext,
    keyDoctrines,
    keyThemes,
    majorFigures,
    authorshipNotes,
    datingNotes,
    purpose,
    setting,
    structure,
    keyPassages,
    canonicalImportance,
    interpretiveNotes,
    liturgicalUse,
    relatedBooks,
  };
}

export const books: Book[] = [
      // PENTATEUCH
  makeBook({
    title: "Genesis",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Pentateuch",
    shelf: 1,
    height: "h-56",
    traditionalAuthor: "Moses",
    authorshipNotes:
      "Jewish and Christian tradition have long attributed Genesis to Moses as part of the Torah. Modern scholarship often discusses compositional development and earlier source material, but the traditional attribution remains central in classical interpretation.",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    datingNotes:
      "On the traditional view, Genesis belongs to the Mosaic era. Many modern scholars argue for later stages of compilation while recognizing the book’s deep antiquity and literary coherence.",
    placeWritten: "Traditionally associated with Sinai / the wilderness",
    setting:
      "Genesis spans primeval and patriarchal history, moving from creation and Eden to the flood, Babel, Canaan, and Egypt. It establishes the world into which the rest of biblical history unfolds.",
    audience: "Israel",
    purpose:
      "Genesis explains the origins of the world, humanity, sin, judgment, nations, covenant, and the patriarchal family through whom God’s redemptive purposes move forward.",
    summary:
      "Genesis recounts creation, the fall, the flood, the spread of nations, and the patriarchal history of Abraham, Isaac, Jacob, and Joseph. It establishes the themes of promise, blessing, seed, land, covenant, and divine providence that shape the rest of Scripture.",
    historicalContext:
      "Genesis lays the foundation of biblical history by establishing the origin of the world, humanity, sin, covenant, and the chosen family through whom God would form Israel. It answers who God is, who man is, why the world is broken, and how divine promise begins to answer that brokenness.",
    structure: [
      "Primeval history (Genesis 1–11)",
      "Abraham and the covenant promises (Genesis 12–25)",
      "Isaac and Jacob (Genesis 26–36)",
      "Joseph and the descent into Egypt (Genesis 37–50)",
    ],
    keyDoctrines: ["Creation", "Fall", "Covenant", "Election"],
    keyThemes: ["Beginnings", "Promise", "Blessing", "Genealogy"],
    majorFigures: ["Adam", "Noah", "Abraham", "Isaac", "Jacob", "Joseph"],
    keyPassages: [
      "Genesis 1:1",
      "Genesis 3:15",
      "Genesis 12:1–3",
      "Genesis 15",
      "Genesis 22",
      "Genesis 50:20",
    ],
    canonicalImportance:
      "Genesis is one of the most foundational books in the canon. It introduces creation, sin, sacrifice, covenant, blessing, seed, land, priest-king imagery, and the line through which the Messiah comes.",
    interpretiveNotes:
      "Genesis stands at the center of debates on creation, covenant theology, typology, and biblical beginnings. It also provides major patterns later fulfilled in Christ.",
    liturgicalUse:
      "Genesis has been widely used in catechesis, creation theology, Easter typology, and teaching on marriage, providence, and covenant.",
    relatedBooks: ["Exodus", "Romans", "Hebrews", "Revelation"],
  }),
  makeBook({
    title: "Exodus",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Pentateuch",
    shelf: 1,
    height: "h-54",
    traditionalAuthor: "Moses",
    authorshipNotes:
      "Jewish and Christian tradition identifies Moses as the author of Exodus. The book itself closely associates Moses with the events, covenant mediation, and legal material it records.",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    datingNotes:
      "Traditional dating links the book with the Mosaic period, while modern scholarly views vary on composition and final form.",
    placeWritten: "Traditionally associated with Sinai / the wilderness",
    setting:
      "Exodus moves from Israel’s oppression in Egypt to redemption through the Passover, the crossing of the sea, the wilderness journey, and the covenant at Sinai.",
    audience: "Israel",
    purpose:
      "Exodus reveals God as the redeemer who delivers His people, enters covenant with them, gives His law, and dwells among them.",
    summary:
      "Exodus tells of Israel’s deliverance from Egypt, the covenant at Sinai, the giving of the law, and the construction of the tabernacle. It is the great Old Testament book of redemption, worship, and divine presence.",
    historicalContext:
      "Exodus is central to Israel’s identity, presenting redemption, covenant, worship, priesthood, holiness, and God’s dwelling with His people as the framework of covenant life.",
    structure: [
      "Israel in Egypt and the call of Moses (Exodus 1–6)",
      "Plagues, Passover, and deliverance (Exodus 7–15)",
      "Journey in the wilderness (Exodus 16–18)",
      "Covenant and law at Sinai (Exodus 19–24)",
      "Tabernacle instructions and construction (Exodus 25–40)",
    ],
    keyDoctrines: ["Redemption", "Law", "Covenant", "Worship"],
    keyThemes: ["Deliverance", "Holiness", "Obedience", "Presence of God"],
    majorFigures: ["Moses", "Aaron", "Pharaoh", "Miriam"],
    keyPassages: [
      "Exodus 3",
      "Exodus 12",
      "Exodus 14",
      "Exodus 19–20",
      "Exodus 33:14",
      "Exodus 40:34–38",
    ],
    canonicalImportance:
      "Exodus provides the central Old Testament pattern of redemption and becomes the backdrop for later themes of Passover, sacrifice, covenant, priesthood, and deliverance in Christ.",
    interpretiveNotes:
      "The book is crucial for biblical theology, especially in relation to the Passover, the law, the tabernacle, and typology fulfilled in the New Testament.",
    liturgicalUse:
      "Exodus is central in Passover theology, baptism imagery, Holy Week reflection, and Christian preaching on redemption.",
    relatedBooks: ["Genesis", "Leviticus", "Hebrews", "John"],
  }),
  makeBook({
    title: "Leviticus",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Pentateuch",
    shelf: 1,
    height: "h-50",
    traditionalAuthor: "Moses",
    authorshipNotes:
      "Traditional interpretation attributes Leviticus to Moses, especially given its strong connection to Sinai, priestly law, and the tabernacle system.",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    datingNotes:
      "The book is set within the Mosaic covenant context and reflects the sacrificial and priestly structure of Israel’s worship.",
    placeWritten: "Sinai / the wilderness",
    setting:
      "Leviticus is situated within Israel’s encampment at Sinai after the completion of the tabernacle and before the people move onward.",
    audience: "Israel, especially priests and worshipers",
    purpose:
      "Leviticus teaches how a holy people is to approach a holy God through sacrifice, purity, priesthood, and covenant obedience.",
    summary:
      "Leviticus gives laws concerning sacrifice, purity, priesthood, holiness, sacred time, and covenant life. It teaches Israel how to live in the presence of the holy God who dwells among them.",
    historicalContext:
      "Leviticus stands at the heart of Torah and explains the sacrificial system, ritual purification, priestly ministry, and holiness code that shaped Israel’s worship and identity.",
    structure: [
      "Sacrificial offerings (Leviticus 1–7)",
      "Ordination of priests (Leviticus 8–10)",
      "Purity laws (Leviticus 11–15)",
      "Day of Atonement (Leviticus 16)",
      "Holiness code (Leviticus 17–27)",
    ],
    keyDoctrines: ["Holiness", "Sacrifice", "Priesthood", "Atonement"],
    keyThemes: ["Purity", "Worship", "Separation", "Obedience"],
    majorFigures: ["Moses", "Aaron", "Priests"],
    keyPassages: [
      "Leviticus 16",
      "Leviticus 17:11",
      "Leviticus 19:2",
      "Leviticus 19:18",
      "Leviticus 23",
    ],
    canonicalImportance:
      "Leviticus is indispensable for understanding sacrifice, atonement, priesthood, holiness, and the background of Christ’s priestly and sacrificial fulfillment.",
    interpretiveNotes:
      "Though often difficult for modern readers, Leviticus is one of the most theologically important books for understanding worship, cleansing, substitution, and access to God.",
    liturgicalUse:
      "Leviticus deeply shapes Christian reflection on sacrifice, holiness, priesthood, and the atoning work of Christ.",
    relatedBooks: ["Exodus", "Numbers", "Hebrews", "1 Peter"],
  }),
  makeBook({
    title: "Numbers",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Pentateuch",
    shelf: 1,
    height: "h-54",
    traditionalAuthor: "Moses",
    authorshipNotes:
      "Tradition assigns Numbers to Moses as part of the Torah. The book records wilderness events, censuses, laws, and narratives associated with his leadership.",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    datingNotes:
      "The traditional setting places the book during Israel’s wilderness journey, though modern views vary regarding composition history.",
    placeWritten: "Wilderness journey",
    setting:
      "Numbers follows Israel’s journey from Sinai toward the promised land, including rebellion, wandering, judgment, and renewed preparation for inheritance.",
    audience: "Israel",
    purpose:
      "Numbers warns against unbelief while showing God’s faithfulness in preserving His covenant people and bringing a new generation toward the land.",
    summary:
      "Numbers recounts Israel’s wilderness wanderings, censuses, rebellions, judgments, and preparations for entering the promised land. The book combines narrative, law, and covenant warning.",
    historicalContext:
      "Numbers highlights both divine faithfulness and the consequences of unbelief. It explains why the first generation fell in the wilderness and how God preserved His promises despite repeated rebellion.",
    structure: [
      "Preparation and ordering of the camp (Numbers 1–10)",
      "Rebellion and wilderness judgment (Numbers 11–20)",
      "Victories and final preparations (Numbers 21–36)",
    ],
    keyDoctrines: ["Providence", "Judgment", "Covenant", "Guidance"],
    keyThemes: ["Wilderness", "Rebellion", "Discipline", "Promise"],
    majorFigures: ["Moses", "Aaron", "Joshua", "Caleb", "Balaam"],
    keyPassages: [
      "Numbers 6:24–26",
      "Numbers 13–14",
      "Numbers 21:4–9",
      "Numbers 24:17",
    ],
    canonicalImportance:
      "Numbers is essential for understanding the wilderness testing motif, divine discipline, covenant perseverance, and typological patterns later fulfilled in Christ.",
    interpretiveNotes:
      "The book is frequently used in the New Testament as a warning against unbelief and as a pattern of pilgrimage, testing, and divine provision.",
    liturgicalUse:
      "Numbers contributes to themes of blessing, pilgrimage, and divine faithfulness in worship and preaching.",
    relatedBooks: ["Leviticus", "Deuteronomy", "John", "1 Corinthians"],
  }),
  makeBook({
    title: "Deuteronomy",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Pentateuch",
    shelf: 1,
    height: "h-55",
    traditionalAuthor: "Moses",
    authorshipNotes:
      "Traditionally understood as Moses’ final covenant speeches, with a concluding editorial notice regarding his death.",
    dateWritten: "Traditionally dated to the 15th–13th century BC",
    datingNotes:
      "The book presents itself as covenant renewal on the plains of Moab and has been central to both traditional and modern discussions of Pentateuchal formation.",
    placeWritten: "Plains of Moab",
    setting:
      "Deuteronomy stands at the threshold of the promised land as Moses addresses the new generation before his death.",
    audience: "The new generation of Israel",
    purpose:
      "Deuteronomy renews the covenant, calls Israel to wholehearted obedience, and prepares the nation for life in the promised land.",
    summary:
      "Deuteronomy contains Moses’ final speeches, restating the law and calling Israel to covenant faithfulness, remembrance, love for God, and obedience in the land.",
    historicalContext:
      "The book prepares Israel to enter the land and emphasizes remembrance, covenant loyalty, worship, centralization, blessing, curse, and the need for a circumcised heart.",
    structure: [
      "Historical prologue (Deuteronomy 1–4)",
      "Restatement of covenant law (Deuteronomy 5–26)",
      "Blessings, curses, and covenant renewal (Deuteronomy 27–30)",
      "Final acts of Moses (Deuteronomy 31–34)",
    ],
    keyDoctrines: ["Covenant Renewal", "Law", "Blessing and Curse"],
    keyThemes: ["Remembrance", "Obedience", "Love", "Inheritance"],
    majorFigures: ["Moses", "Joshua", "Israel"],
    keyPassages: [
      "Deuteronomy 6:4–9",
      "Deuteronomy 18:15",
      "Deuteronomy 28",
      "Deuteronomy 30:6",
    ],
    canonicalImportance:
      "Deuteronomy powerfully shapes the rest of the Old Testament, especially covenant theology, prophetic warning, kingship expectations, and the interpretation of Israel’s history.",
    interpretiveNotes:
      "This book is central in discussions of covenant, law, heart religion, blessings and curses, and the theological interpretation of Israel’s later exile.",
    liturgicalUse:
      "Deuteronomy has long been used in catechesis, covenant renewal, and reflection on love for God and obedience.",
    relatedBooks: ["Joshua", "2 Kings", "Jeremiah", "Matthew"],
  }),

  // HISTORICAL
  makeBook({
    title: "Joshua",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    traditionalAuthor: "Traditionally Joshua, with later completion",
    authorshipNotes:
      "Jewish and Christian tradition often associates the core of the book with Joshua, while also recognizing final editorial shaping.",
    dateWritten: "Traditionally early monarchy or earlier sources",
    datingNotes:
      "The book preserves early conquest traditions and was likely shaped for Israel’s later covenant memory.",
    placeWritten: "Canaan / Israel",
    setting:
      "Joshua records Israel’s entry into the promised land, military campaigns, allotment of inheritance, and covenant reaffirmation.",
    audience: "Israel",
    purpose:
      "Joshua demonstrates God’s faithfulness in fulfilling His promises to bring Israel into the land and calls the people to covenant fidelity.",
    summary:
      "Joshua narrates the conquest and division of the promised land under Joshua’s leadership. It highlights divine promise fulfilled, covenant inheritance received, and the call to serve the Lord faithfully.",
    historicalContext:
      "The book stands at the transition from wilderness wandering to settled covenant life in the land. It presents both divine gift and covenant responsibility.",
    structure: [
      "Crossing into the land (Joshua 1–5)",
      "Conquest campaigns (Joshua 6–12)",
      "Distribution of the land (Joshua 13–21)",
      "Farewell and covenant renewal (Joshua 22–24)",
    ],
    keyDoctrines: ["Promise Fulfillment", "Judgment", "Covenant"],
    keyThemes: ["Conquest", "Inheritance", "Faithfulness", "Courage"],
    majorFigures: ["Joshua", "Rahab", "Caleb"],
    keyPassages: ["Joshua 1:8–9", "Joshua 6", "Joshua 21:45", "Joshua 24:15"],
    canonicalImportance:
      "Joshua continues the Pentateuchal promise of land and becomes a key book for themes of inheritance, holy war, leadership transition, and covenant loyalty.",
    interpretiveNotes:
      "The book raises important theological questions about conquest, divine judgment, promise, and typology, especially in relation to rest and inheritance.",
    liturgicalUse:
      "Joshua is often used in preaching on courage, covenant commitment, and God’s faithfulness to His promises.",
    relatedBooks: ["Deuteronomy", "Judges", "Hebrews"],
  }),
  makeBook({
    title: "Judges",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-54",
    traditionalAuthor: "Traditionally Samuel or prophetic compiler",
    authorshipNotes:
      "Traditional views often associate the book with Samuel or an early prophetic compiler, though its exact authorship is uncertain.",
    dateWritten: "Early monarchy setting",
    datingNotes:
      "The repeated refrain about the absence of a king suggests reflection from a later period on the chaotic age of the judges.",
    placeWritten: "Israel",
    setting:
      "Judges unfolds during the unsettled period between the death of Joshua and the establishment of the monarchy.",
    audience: "Israel",
    purpose:
      "Judges exposes the destructive cycle of covenant unfaithfulness and shows Israel’s deep need for righteous leadership and divine mercy.",
    summary:
      "Judges recounts cycles of Israel’s sin, oppression, crying out, and deliverance under various judges. It portrays a nation in spiritual and moral decline.",
    historicalContext:
      "The book depicts a fragmented tribal society repeatedly falling into idolatry and disorder. It explains the moral and covenant crisis that set the stage for kingship.",
    structure: [
      "Introduction and incomplete conquest (Judges 1–3)",
      "Cycles of judges and deliverers (Judges 3–16)",
      "Appendices of social and religious chaos (Judges 17–21)",
    ],
    keyDoctrines: ["Sin", "Judgment", "Deliverance"],
    keyThemes: ["Cycle", "Apostasy", "Mercy", "Chaos"],
    majorFigures: ["Deborah", "Gideon", "Jephthah", "Samson"],
    keyPassages: ["Judges 2:11–19", "Judges 6", "Judges 13–16", "Judges 21:25"],
    canonicalImportance:
      "Judges reveals the deep instability of Israel apart from covenant faithfulness and foreshadows the need for godly kingship and ultimate deliverance.",
    interpretiveNotes:
      "The book is often misunderstood as a collection of heroic tales, but it is fundamentally a theological history of decline and covenant breakdown.",
    liturgicalUse:
      "Judges is commonly used in moral and theological reflection on sin, compromise, leadership, and the need for redemption.",
    relatedBooks: ["Joshua", "Ruth", "1 Samuel"],
  }),
  makeBook({
    title: "Ruth",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-44",
    traditionalAuthor: "Traditionally Samuel",
    authorshipNotes:
      "Tradition frequently connected Ruth with Samuel, though the book itself does not name its author.",
    dateWritten: "Traditionally during or after the judges period",
    datingNotes:
      "Its retrospective look toward David’s genealogy suggests composition after David’s rise or during the monarchy.",
    placeWritten: "Israel",
    setting:
      "Ruth takes place during the time of the judges but stands apart from that book’s chaos through its focus on faithfulness, kindness, and providence.",
    audience: "Israel",
    purpose:
      "Ruth highlights God’s providence, covenant loyalty, and the inclusion of a foreign woman in the messianic line.",
    summary:
      "Ruth tells of loyalty, redemption, and God’s providence through the story of Ruth, Naomi, and Boaz. It is a quiet but powerful account of covenant faithfulness and hope.",
    historicalContext:
      "Set in the era of the judges, the book offers a contrasting portrait of righteousness, family loyalty, and divine ordering amid a dark national period.",
    structure: [
      "Loss and return to Bethlehem (Ruth 1)",
      "Ruth and Boaz in the fields (Ruth 2)",
      "Appeal at the threshing floor (Ruth 3)",
      "Redemption and genealogy (Ruth 4)",
    ],
    keyDoctrines: ["Providence", "Redemption", "Covenant Mercy"],
    keyThemes: ["Loyalty", "Family", "Harvest", "Hope"],
    majorFigures: ["Ruth", "Naomi", "Boaz"],
    keyPassages: ["Ruth 1:16–17", "Ruth 2", "Ruth 3", "Ruth 4:13–17"],
    canonicalImportance:
      "Ruth links the period of the judges to the line of David and ultimately to the Messiah, while also illustrating redemption, faithful love, and inclusion.",
    interpretiveNotes:
      "The book is especially rich for themes of kinsman-redeemer, providence, covenant loyalty, and the incorporation of the nations into God’s purposes.",
    liturgicalUse:
      "Ruth has often been used in teaching on marriage, redemption, faithfulness, and divine providence.",
    relatedBooks: ["Judges", "1 Samuel", "Matthew"],
  }),
  makeBook({
    title: "1 Samuel",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-56",
    traditionalAuthor: "Traditionally Samuel with prophetic sources",
    authorshipNotes:
      "The book is traditionally connected with Samuel and later prophetic records, though the final form reflects broader composition.",
    dateWritten: "Early monarchy / compiled from earlier records",
    datingNotes:
      "The book reflects events surrounding the transition from judgeship to kingship in Israel.",
    placeWritten: "Israel",
    setting:
      "1 Samuel covers the waning of the judges, the ministry of Samuel, the rise and fall of Saul, and the emergence of David.",
    audience: "Israel",
    purpose:
      "The book explains Israel’s transition into monarchy and emphasizes that true kingship must remain under God’s authority.",
    summary:
      "1 Samuel narrates the transition from judges to kings, focusing on Samuel, Saul, and David. It explores leadership, obedience, kingship, covenant hope, and divine election.",
    historicalContext:
      "It records Israel’s demand for a king like the nations, the failure of Saul, and the rise of David as the chosen ruler.",
    structure: [
      "Samuel’s birth and rise (1 Samuel 1–7)",
      "Saul’s rise and decline (1 Samuel 8–15)",
      "David’s anointing and conflict with Saul (1 Samuel 16–31)",
    ],
    keyDoctrines: ["Kingship", "Obedience", "Anointing"],
    keyThemes: ["Leadership", "Rejection", "Calling", "Faith"],
    majorFigures: ["Samuel", "Saul", "David", "Jonathan", "Hannah"],
    keyPassages: [
      "1 Samuel 3",
      "1 Samuel 8",
      "1 Samuel 13:14",
      "1 Samuel 16",
      "1 Samuel 17",
    ],
    canonicalImportance:
      "1 Samuel is foundational for biblical kingship theology and for the rise of David, through whom messianic hope becomes more sharply defined.",
    interpretiveNotes:
      "The book examines the difference between outward appearance and divine choice, between political desire and covenant fidelity.",
    liturgicalUse:
      "1 Samuel is often used in preaching on calling, prayer, kingship, and the heart before God.",
    relatedBooks: ["Judges", "2 Samuel", "Psalms"],
  }),
  makeBook({
    title: "2 Samuel",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    traditionalAuthor: "Prophetic court history / traditional compilation",
    authorshipNotes:
      "Traditional interpretation sees the book as based on royal and prophetic records that preserve the story of David’s reign.",
    dateWritten: "Monarchical period",
    datingNotes:
      "The work reflects material from David’s reign, though its final literary shape came through later historical transmission.",
    placeWritten: "Israel",
    setting:
      "2 Samuel centers on David’s reign in Jerusalem, his military victories, covenant promises, personal sins, and family troubles.",
    audience: "Israel",
    purpose:
      "The book presents both the glory and the weakness of Davidic kingship while establishing the covenant promise that shapes messianic hope.",
    summary:
      "2 Samuel records David’s reign, victories, failures, and covenant promise. It is a key book for understanding kingship, mercy, judgment, and the future hope tied to David’s house.",
    historicalContext:
      "David unites the kingdom, establishes Jerusalem, receives the covenant promise of an enduring house, yet also brings sorrow through grave sin and family disorder.",
    structure: [
      "David’s ascent and consolidation (2 Samuel 1–10)",
      "David’s sin and its consequences (2 Samuel 11–20)",
      "Final narratives and reflections (2 Samuel 21–24)",
    ],
    keyDoctrines: ["Davidic Covenant", "Kingship", "Grace", "Judgment"],
    keyThemes: ["Kingship", "Mercy", "Sin", "Promise"],
    majorFigures: ["David", "Bathsheba", "Nathan", "Absalom"],
    keyPassages: [
      "2 Samuel 5",
      "2 Samuel 7",
      "2 Samuel 11–12",
      "2 Samuel 22",
      "2 Samuel 24",
    ],
    canonicalImportance:
      "2 Samuel is central for the Davidic covenant and therefore for messianic theology throughout the rest of Scripture.",
    interpretiveNotes:
      "The book refuses to romanticize David, showing both covenant promise and the destructive consequences of sin.",
    liturgicalUse:
      "2 Samuel is often used in teaching on repentance, covenant promise, kingship, and messianic expectation.",
    relatedBooks: ["1 Samuel", "1 Kings", "Psalms", "Luke"],
  }),
  makeBook({
    title: "1 Kings",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    traditionalAuthor: "Traditionally Jeremiah or later prophetic historians",
    authorshipNotes:
      "Traditional views sometimes link Kings to Jeremiah, though more broadly it is understood as prophetic historiography drawing from royal sources.",
    dateWritten: "Exilic or later compilation",
    datingNotes:
      "The book interprets Israel’s history through covenant faithfulness and infidelity, likely from an exilic or near-exilic perspective.",
    placeWritten: "Israel / Judah",
    setting:
      "1 Kings moves from Solomon’s reign and the temple to the division of the kingdom and the ministry of Elijah.",
    audience: "Israel and Judah",
    purpose:
      "The book explains the spiritual and political fracture of the kingdom and shows how idolatry corrupts covenant life.",
    summary:
      "1 Kings recounts Solomon’s reign, the building of the temple, and the division of the kingdom. It emphasizes wisdom, glory, idolatry, and prophetic confrontation.",
    historicalContext:
      "Israel’s monarchy reaches great splendor under Solomon but quickly descends into division and false worship. The book traces the roots of national decline.",
    structure: [
      "Solomon’s reign and the temple (1 Kings 1–11)",
      "Division of the kingdom (1 Kings 12–16)",
      "Elijah and the northern kingdom crisis (1 Kings 17–22)",
    ],
    keyDoctrines: ["Temple", "Kingship", "Judgment"],
    keyThemes: ["Wisdom", "Division", "Idolatry", "Prophecy"],
    majorFigures: ["Solomon", "Elijah", "Jeroboam", "Rehoboam"],
    keyPassages: [
      "1 Kings 3",
      "1 Kings 8",
      "1 Kings 11",
      "1 Kings 18",
      "1 Kings 19",
    ],
    canonicalImportance:
      "1 Kings is foundational for understanding temple theology, the divided monarchy, prophetic witness, and the covenant logic of later judgment.",
    interpretiveNotes:
      "The book highlights the tragic contrast between covenant glory and covenant corruption, especially through the twin themes of temple and idolatry.",
    liturgicalUse:
      "It is often used in teaching on wisdom, prayer, worship, idolatry, and prophetic courage.",
    relatedBooks: ["2 Samuel", "2 Kings", "2 Chronicles"],
  }),
  makeBook({
    title: "2 Kings",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    traditionalAuthor: "Traditionally Jeremiah or later prophetic historians",
    authorshipNotes:
      "Like 1 Kings, this book belongs to the prophetic historical tradition that interprets Israel’s downfall in covenantal terms.",
    dateWritten: "Exilic or later compilation",
    datingNotes:
      "Its final form almost certainly reflects knowledge of the exile and interprets it as the consequence of persistent disobedience.",
    placeWritten: "Israel / Judah / exile",
    setting:
      "2 Kings traces the final decline of both kingdoms, including prophetic ministries, reform attempts, and the eventual fall of Samaria and Jerusalem.",
    audience: "The covenant people in exile or afterward",
    purpose:
      "The book explains why exile came and shows that covenant unfaithfulness, especially idolatry, leads to judgment.",
    summary:
      "2 Kings tells of the decline and fall of Israel and Judah, ending in exile. It is a sobering theological history of broken covenant and prophetic warning.",
    historicalContext:
      "The northern kingdom falls to Assyria, Judah temporarily reforms, but Jerusalem eventually falls to Babylon. The book reads history through the lens of covenant accountability.",
    structure: [
      "Elijah and Elisha traditions (2 Kings 1–8)",
      "Decline of Israel and Judah (2 Kings 9–17)",
      "Judah’s final years and exile (2 Kings 18–25)",
    ],
    keyDoctrines: ["Judgment", "Covenant", "Prophetic Warning"],
    keyThemes: ["Exile", "Idolatry", "Decline", "Justice"],
    majorFigures: ["Elisha", "Hezekiah", "Josiah", "Nebuchadnezzar"],
    keyPassages: [
      "2 Kings 2",
      "2 Kings 17",
      "2 Kings 18–20",
      "2 Kings 22–23",
      "2 Kings 25",
    ],
    canonicalImportance:
      "2 Kings provides the theological explanation for exile and becomes essential for understanding prophetic literature and post-exilic hope.",
    interpretiveNotes:
      "The book demonstrates that political collapse is not merely geopolitical but covenantal and theological.",
    liturgicalUse:
      "2 Kings is often used in reflection on reform, judgment, repentance, and the seriousness of idolatry.",
    relatedBooks: ["Deuteronomy", "Jeremiah", "2 Chronicles", "Lamentations"],
  }),
  makeBook({
    title: "1 Chronicles",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-53",
    traditionalAuthor: "Traditionally Ezra / the Chronicler",
    authorshipNotes:
      "The Chronicler is traditionally associated with Ezra or an allied post-exilic writer who shaped Israel’s history for the restored community.",
    dateWritten: "Post-exilic period",
    datingNotes:
      "The work reflects post-exilic concerns, especially genealogy, temple worship, and Davidic continuity.",
    placeWritten: "Jerusalem / Judah",
    setting:
      "1 Chronicles retells biblical history from Adam to David, emphasizing covenant continuity and worship-centered kingship.",
    audience: "Post-exilic Israel",
    purpose:
      "The book encourages the restored community by rooting them in sacred history, priestly order, and Davidic hope.",
    summary:
      "1 Chronicles retells early biblical history with special emphasis on genealogies, David, worship, and preparations for the temple. It presents Israel’s story in a liturgical and covenantal key.",
    historicalContext:
      "Written for the post-exilic community, the book strengthens identity by highlighting continuity with Israel’s sacred past and by focusing on worship and the Davidic pattern.",
    structure: [
      "Genealogies and sacred memory (1 Chronicles 1–9)",
      "Saul’s death and David’s reign (1 Chronicles 10–21)",
      "Temple preparations and David’s final acts (1 Chronicles 22–29)",
    ],
    keyDoctrines: ["Covenant", "Temple Worship", "Davidic Hope"],
    keyThemes: ["Genealogy", "Worship", "Kingship", "Restoration"],
    majorFigures: ["David", "Saul", "Levites"],
    keyPassages: [
      "1 Chronicles 16",
      "1 Chronicles 17",
      "1 Chronicles 22",
      "1 Chronicles 29",
    ],
    canonicalImportance:
      "1 Chronicles reinterprets Israel’s past for a restored people and stresses worship, priestly order, and Davidic continuity.",
    interpretiveNotes:
      "Compared with Samuel–Kings, Chronicles is more selective and theological in ways that foreground temple-centered hope.",
    liturgicalUse:
      "The book contributes strongly to ecclesial reflection on worship, praise, sacred memory, and ordered service before God.",
    relatedBooks: ["2 Samuel", "2 Chronicles", "Ezra"],
  }),
  makeBook({
    title: "2 Chronicles",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-53",
    traditionalAuthor: "Traditionally Ezra / the Chronicler",
    authorshipNotes:
      "Like 1 Chronicles, this book is associated with the Chronicler’s post-exilic theological retelling of Israel’s history.",
    dateWritten: "Post-exilic period",
    datingNotes:
      "Its perspective is shaped by temple worship, reform, and restoration after exile.",
    placeWritten: "Jerusalem / Judah",
    setting:
      "2 Chronicles retells the history of Judah from Solomon through exile and concludes with the opening of restoration under Cyrus.",
    audience: "Post-exilic Israel",
    purpose:
      "The book calls the restored community to covenant fidelity by highlighting temple-centered worship, reform, and divine mercy.",
    summary:
      "2 Chronicles recounts the history of Judah from Solomon to the exile and restoration. It focuses on temple worship, reforming kings, covenant failure, and renewed hope.",
    historicalContext:
      "The Chronicler presents Judah’s story in a way that emphasizes the religious causes of decline and the possibility of restoration through repentance.",
    structure: [
      "Solomon and the temple (2 Chronicles 1–9)",
      "Kings of Judah and reform cycles (2 Chronicles 10–36)",
    ],
    keyDoctrines: ["Temple", "Repentance", "Restoration"],
    keyThemes: ["Reform", "Judgment", "Return", "Worship"],
    majorFigures: ["Solomon", "Hezekiah", "Josiah", "Cyrus"],
    keyPassages: [
      "2 Chronicles 7:14",
      "2 Chronicles 20",
      "2 Chronicles 29–31",
      "2 Chronicles 34–35",
      "2 Chronicles 36:22–23",
    ],
    canonicalImportance:
      "2 Chronicles interprets Judah’s history around worship, repentance, and covenant renewal and points forward to restoration after exile.",
    interpretiveNotes:
      "The book’s theological selectivity makes it particularly important for understanding post-exilic identity and sacred history.",
    liturgicalUse:
      "2 Chronicles has often been used in reflection on revival, repentance, the temple, and faithful worship.",
    relatedBooks: ["1 Kings", "2 Kings", "Ezra", "Nehemiah"],
  }),
  makeBook({
    title: "Ezra",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-46",
    traditionalAuthor: "Traditionally Ezra",
    authorshipNotes:
      "Traditional interpretation associates the book with Ezra, priest and scribe, though the final text likely reflects compilation of memoirs and records.",
    dateWritten: "Post-exilic period",
    datingNotes:
      "The book belongs to the Persian period and reflects the early phases of return from exile.",
    placeWritten: "Jerusalem / Persian period",
    setting:
      "Ezra records the return from exile, rebuilding of the temple, opposition from enemies, and reform under Ezra’s leadership.",
    audience: "Returned exiles",
    purpose:
      "Ezra teaches that restoration after judgment requires renewed worship, reverence for the law, and covenant faithfulness.",
    summary:
      "Ezra recounts the return from exile, rebuilding of the temple, and reform under Ezra. It is a book of restoration, sacred order, and covenant renewal.",
    historicalContext:
      "Set in the Persian period, Ezra reflects the fragile reconstitution of Jewish life after Babylonian exile and the need to preserve covenant identity.",
    structure: [
      "First return and rebuilding of the temple (Ezra 1–6)",
      "Ezra’s mission and reform (Ezra 7–10)",
    ],
    keyDoctrines: ["Restoration", "Law", "Worship"],
    keyThemes: ["Return", "Temple", "Purity", "Renewal"],
    majorFigures: ["Ezra", "Zerubbabel", "Joshua son of Jozadak"],
    keyPassages: ["Ezra 1", "Ezra 3", "Ezra 6", "Ezra 7:10", "Ezra 9"],
    canonicalImportance:
      "Ezra is essential for understanding restoration theology, the post-exilic community, and the renewed centrality of law and worship.",
    interpretiveNotes:
      "The book raises major questions about identity, holiness, separation, and covenant continuity after exile.",
    liturgicalUse:
      "Ezra has often been used in teaching on Scripture, reform, reverence for the law, and restoration.",
    relatedBooks: ["2 Chronicles", "Nehemiah", "Haggai", "Zechariah"],
  }),
  makeBook({
    title: "Nehemiah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-46",
    traditionalAuthor: "Traditionally Nehemiah with Ezra material",
    authorshipNotes:
      "Nehemiah contains first-person memoir material and has long been associated with Nehemiah himself, along with related editorial shaping.",
    dateWritten: "Post-exilic period",
    datingNotes:
      "The book belongs to the Persian period and reflects later phases of restoration after the initial return.",
    placeWritten: "Jerusalem / Persian period",
    setting:
      "Nehemiah follows the rebuilding of Jerusalem’s walls, opposition from adversaries, and communal covenant reform.",
    audience: "Returned exiles",
    purpose:
      "The book demonstrates that restoration involves not only structures but also spiritual renewal, disciplined leadership, and covenant obedience.",
    summary:
      "Nehemiah narrates the rebuilding of Jerusalem’s walls and the renewal of covenant life among the returned exiles. It combines leadership, prayer, reform, and perseverance.",
    historicalContext:
      "The returned community remains politically vulnerable and spiritually fragile. Nehemiah shows how communal stability required both physical rebuilding and moral renewal.",
    structure: [
      "Nehemiah’s call and rebuilding mission (Nehemiah 1–7)",
      "Reading of the law and covenant renewal (Nehemiah 8–10)",
      "Community ordering and later reforms (Nehemiah 11–13)",
    ],
    keyDoctrines: ["Restoration", "Providence", "Covenant Renewal"],
    keyThemes: ["Rebuilding", "Prayer", "Leadership", "Holiness"],
    majorFigures: ["Nehemiah", "Ezra", "Sanballat"],
    keyPassages: [
      "Nehemiah 1",
      "Nehemiah 2",
      "Nehemiah 4",
      "Nehemiah 8",
      "Nehemiah 9",
    ],
    canonicalImportance:
      "Nehemiah is crucial for understanding post-exilic identity, leadership, covenant renewal, and the rebuilding of communal life after judgment.",
    interpretiveNotes:
      "The book is often read for leadership principles, but its deepest significance lies in covenant restoration under divine providence.",
    liturgicalUse:
      "Nehemiah is frequently used in teaching on prayer, leadership, perseverance, repentance, and communal renewal.",
    relatedBooks: ["Ezra", "Haggai", "Malachi"],
  }),
  makeBook({
    title: "Esther",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-45",
    traditionalAuthor: "Traditional authorship uncertain",
    authorshipNotes:
      "The author of Esther is not named. The work reflects close knowledge of Persian court life and Jewish memory of deliverance in exile.",
    dateWritten: "Persian period or later",
    datingNotes:
      "The final form likely comes from a period after the events, preserving them for liturgical remembrance and communal identity.",
    placeWritten: "Persian empire setting",
    setting:
      "Esther takes place among the Jews in the Persian diaspora, especially within the court context of Susa.",
    audience: "Jews in dispersion",
    purpose:
      "Esther preserves the memory of Jewish deliverance and teaches that God preserves His people even when His presence is hidden.",
    summary:
      "Esther recounts the deliverance of the Jewish people in Persia through Esther and Mordecai. It is a dramatic story of providence, reversal, courage, and covenant preservation.",
    historicalContext:
      "The book reflects Jewish life under foreign imperial rule and the vulnerability of God’s people in diaspora. It grounds the later celebration of Purim.",
    structure: [
      "Esther’s rise to the court (Esther 1–2)",
      "Haman’s plot and Esther’s courage (Esther 3–5)",
      "Reversal and deliverance (Esther 6–10)",
    ],
    keyDoctrines: ["Providence", "Preservation", "Deliverance"],
    keyThemes: ["Courage", "Reversal", "Identity", "Survival"],
    majorFigures: ["Esther", "Mordecai", "Haman", "Ahasuerus"],
    keyPassages: ["Esther 4:14", "Esther 5", "Esther 7", "Esther 9"],
    canonicalImportance:
      "Esther powerfully displays divine providence in hidden form and secures a major place in the biblical theology of preservation.",
    interpretiveNotes:
      "The absence of God’s explicit name in the Hebrew form of Esther has made the book especially important for reflection on providence and hiddenness.",
    liturgicalUse:
      "Esther is central to the remembrance of Purim and to teaching on courage, providence, and covenant preservation.",
    relatedBooks: ["Ezra", "Nehemiah", "Daniel"],
  }),

  // WISDOM
  makeBook({
    title: "Job",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Wisdom",
    shelf: 2,
    traditionalAuthor: "Traditional authorship uncertain",
    authorshipNotes:
      "The author of Job is unknown. The book reflects profound literary artistry and ancient wisdom reflection on suffering and justice.",
    dateWritten: "Ancient composition; exact date uncertain",
    datingNotes:
      "Its setting appears patriarchal in some respects, though its final literary form may be later. Its precise dating remains debated.",
    placeWritten: "Ancient Near Eastern setting",
    setting:
      "Job unfolds in a wisdom setting outside the direct narrative line of Israel’s national history and confronts universal questions of suffering and righteousness.",
    audience: "The people of God",
    purpose:
      "Job explores the mystery of righteous suffering and teaches humility before the wisdom and sovereignty of God.",
    summary:
      "Job wrestles with suffering, justice, divine wisdom, and human limitation. Through poetry and dialogue, it refuses simplistic explanations and leads the reader toward reverent trust.",
    historicalContext:
      "The book belongs to the wisdom tradition and addresses one of the deepest questions of human existence: why the righteous suffer.",
    structure: [
      "Prologue in heaven and earth (Job 1–2)",
      "Dialogues with friends (Job 3–31)",
      "Elihu’s speeches (Job 32–37)",
      "The Lord’s speeches and resolution (Job 38–42)",
    ],
    keyDoctrines: ["Providence", "Suffering", "Wisdom"],
    keyThemes: ["Trial", "Faith", "Mystery", "Endurance"],
    majorFigures: ["Job", "Eliphaz", "Bildad", "Zophar", "Elihu"],
    keyPassages: ["Job 1–2", "Job 19:25–27", "Job 28", "Job 38–42"],
    canonicalImportance:
      "Job is one of the canon’s great meditations on suffering, divine sovereignty, and the limitations of human understanding.",
    interpretiveNotes:
      "The book resists easy moral formulas and insists that true wisdom begins in reverent submission before God.",
    liturgicalUse:
      "Job has often been read in times of grief, suffering, and theological reflection on endurance and hope.",
    relatedBooks: ["Psalms", "Ecclesiastes", "James"],
  }),
  makeBook({
    title: "Psalms",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Wisdom",
    shelf: 2,
    height: "h-60",
    width: "w-[4.5rem]",
    traditionalAuthor: "Primarily David, with other inspired contributors",
    authorshipNotes:
      "Many psalms are attributed to David, while others are linked to Asaph, the sons of Korah, Solomon, Moses, and anonymous worship traditions.",
    dateWritten:
      "Collected across multiple centuries, traditionally rooted in the monarchy",
    datingNotes:
      "The Psalter developed over time and reflects worship across many stages of Israel’s history.",
    placeWritten: "Israel, especially Jerusalem and related worship settings",
    setting:
      "Psalms arises from temple worship, royal life, personal lament, communal distress, thanksgiving, and liturgical celebration.",
    audience: "The people of God in worship",
    purpose:
      "The Psalms teach God’s people how to pray, praise, lament, repent, remember, hope, and worship in every season of life.",
    summary:
      "Psalms is the inspired hymnbook and prayer book of Scripture, expressing praise, lament, repentance, thanksgiving, wisdom, royal hope, and messianic expectation.",
    historicalContext:
      "The Psalter emerged from Israel’s worship life and remained central in Jewish and Christian devotion. It gathers prayers shaped by covenant history, kingship, exile, repentance, and hope.",
    structure: [
      "Book I (Psalms 1–41)",
      "Book II (Psalms 42–72)",
      "Book III (Psalms 73–89)",
      "Book IV (Psalms 90–106)",
      "Book V (Psalms 107–150)",
    ],
    keyDoctrines: ["Worship", "Kingship", "Repentance", "Messianic Hope"],
    keyThemes: ["Praise", "Lament", "Trust", "Deliverance"],
    majorFigures: ["David", "Asaph", "Sons of Korah", "Solomon"],
    keyPassages: [
      "Psalm 1",
      "Psalm 2",
      "Psalm 22",
      "Psalm 23",
      "Psalm 51",
      "Psalm 110",
    ],
    canonicalImportance:
      "Psalms is one of the most frequently used books in both Jewish and Christian tradition and is central for worship, theology, Christology, and prayer.",
    interpretiveNotes:
      "The Psalter contains individual and corporate prayer, royal theology, wisdom framing, and many passages interpreted messianically in the New Testament.",
    liturgicalUse:
      "No biblical book has had wider liturgical use than the Psalms. They are foundational to prayer, sung worship, offices, and devotional life.",
    relatedBooks: ["1 Samuel", "2 Samuel", "Luke", "Hebrews"],
  }),
  makeBook({
    title: "Proverbs",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Wisdom",
    shelf: 2,
    traditionalAuthor: "Primarily Solomon, with other wisdom contributors",
    authorshipNotes:
      "The book is chiefly associated with Solomon but also includes material attributed to other sages such as Agur and Lemuel.",
    dateWritten: "Monarchical period with later compilation",
    datingNotes:
      "Proverbs likely grew over time as collections of wisdom sayings were preserved and arranged.",
    placeWritten: "Israel",
    setting:
      "The book belongs to Israel’s wisdom tradition and is oriented toward instruction in covenantal prudence and righteous living.",
    audience: "Israel and all seekers of wisdom",
    purpose:
      "Proverbs trains the reader in wise, disciplined, God-fearing living in speech, work, relationships, leadership, and moral judgment.",
    summary:
      "Proverbs presents practical wisdom for righteous living under the fear of the Lord. It teaches moral discernment, disciplined speech, justice, and prudence in daily life.",
    historicalContext:
      "The book reflects Israel’s wisdom tradition while grounding true wisdom not in mere pragmatism but in reverence for the Lord.",
    structure: [
      "Parental instruction and Lady Wisdom (Proverbs 1–9)",
      "Main Solomonic sayings (Proverbs 10–29)",
      "Words of Agur and Lemuel (Proverbs 30–31)",
    ],
    keyDoctrines: ["Wisdom", "Fear of the Lord", "Righteousness"],
    keyThemes: ["Instruction", "Prudence", "Speech", "Discipline"],
    majorFigures: ["Solomon", "Agur", "Lemuel"],
    keyPassages: [
      "Proverbs 1:7",
      "Proverbs 3:5–6",
      "Proverbs 8",
      "Proverbs 9:10",
      "Proverbs 31",
    ],
    canonicalImportance:
      "Proverbs is one of Scripture’s central books for moral formation and the theology of wisdom rooted in the fear of God.",
    interpretiveNotes:
      "The sayings are general truths about ordered life before God, not unconditional guarantees detached from covenant wisdom and humility.",
    liturgicalUse:
      "Proverbs is widely used in teaching, catechesis, family instruction, and moral formation.",
    relatedBooks: ["Job", "Ecclesiastes", "James"],
  }),
  makeBook({
    title: "Ecclesiastes",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Wisdom",
    shelf: 2,
    height: "h-45",
    traditionalAuthor: "Traditionally Solomon / Qoheleth",
    authorshipNotes:
      "The speaker identifies as Qoheleth, traditionally linked with Solomon. Interpretation varies regarding literary persona and historical authorship.",
    dateWritten: "Traditionally monarchical; exact dating debated",
    datingNotes:
      "Its final form may be later than Solomon’s reign, though it is framed in Solomonic royal wisdom terms.",
    placeWritten: "Jerusalem",
    setting:
      "Ecclesiastes reflects on life under the sun, confronting mortality, toil, pleasure, injustice, and the limits of human understanding.",
    audience: "Israel and thoughtful hearers",
    purpose:
      "The book exposes the vanity of life pursued apart from God and summons the reader to reverent fear, humility, and measured enjoyment of God’s gifts.",
    summary:
      "Ecclesiastes reflects on the vanity of life under the sun and the need to fear God. It probes work, pleasure, death, time, and meaning in a fallen world.",
    historicalContext:
      "The book belongs to wisdom literature and voices a searching meditation on mortality, frustration, and divine sovereignty.",
    structure: [
      "Programmatic statement of vanity (Ecclesiastes 1)",
      "Explorations of pleasure, wisdom, work, and time (Ecclesiastes 2–8)",
      "Reflections on aging, mortality, and final exhortation (Ecclesiastes 9–12)",
    ],
    keyDoctrines: ["Wisdom", "Providence", "Judgment"],
    keyThemes: ["Vanity", "Mortality", "Enjoyment", "Fear of God"],
    majorFigures: ["Qoheleth"],
    keyPassages: [
      "Ecclesiastes 1:2",
      "Ecclesiastes 3:1–11",
      "Ecclesiastes 5",
      "Ecclesiastes 12:1–14",
    ],
    canonicalImportance:
      "Ecclesiastes is a uniquely searching biblical meditation on life’s limits and on the necessity of fearing God in a passing world.",
    interpretiveNotes:
      "The phrase 'under the sun' is central to the book’s perspective and helps explain its tension between realism and reverent faith.",
    liturgicalUse:
      "Ecclesiastes is often used in funerals, meditations on time and mortality, and reflection on the transience of earthly life.",
    relatedBooks: ["Job", "Proverbs", "Psalms"],
  }),
  makeBook({
    title: "Song of Solomon",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Wisdom",
    shelf: 2,
    height: "h-44",
    traditionalAuthor: "Traditionally Solomon",
    authorshipNotes:
      "The book is traditionally associated with Solomon, though interpretation of the exact literary voice varies.",
    dateWritten: "Traditionally monarchical period",
    datingNotes:
      "The Song belongs to Israel’s wisdom and poetic tradition and has long invited both literal and typological readings.",
    placeWritten: "Israel",
    setting:
      "The book unfolds as poetic celebration of love, desire, beauty, longing, delight, and covenant union.",
    audience: "Israel / the people of God",
    purpose:
      "Song of Solomon honors covenant love and invites reflection on the beauty, strength, and delight of marital affection.",
    summary:
      "Song of Solomon celebrates covenant love, beauty, desire, and marital affection through rich poetry and imagery. It has also been read typologically as reflecting the love between God and His people.",
    historicalContext:
      "The book stands within wisdom literature yet differs from Proverbs and Ecclesiastes by focusing on love poetry and covenant delight.",
    structure: [
      "Longing and courtship poems",
      "Celebration of union",
      "Separation and renewed seeking",
      "Final affirmations of love",
    ],
    keyDoctrines: ["Marriage", "Love", "Covenant Imagery"],
    keyThemes: ["Love", "Beauty", "Union", "Delight"],
    majorFigures: ["Bride", "Bridegroom"],
    keyPassages: [
      "Song of Solomon 2:1–7",
      "Song of Solomon 4",
      "Song of Solomon 6",
      "Song of Solomon 8:6–7",
    ],
    canonicalImportance:
      "The Song preserves a positive theology of marital love and has played an important role in typological readings of divine-human communion.",
    interpretiveNotes:
      "Interpretation has often moved between literal, moral, and allegorical approaches, especially in Jewish and Christian tradition.",
    liturgicalUse:
      "The book has been used in teaching on marriage, purity, covenant love, and mystical union imagery.",
    relatedBooks: ["Genesis", "Ephesians", "Revelation"],
  }),
    // PROPHETS
  makeBook({
    title: "Isaiah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-58",
    traditionalAuthor: "Isaiah son of Amoz",
    authorshipNotes:
      "Jewish and Christian tradition attributes the book to Isaiah son of Amoz. Later scholarship often distinguishes sections within the book while still recognizing its profound theological unity.",
    dateWritten: "8th century BC and surrounding prophetic tradition",
    datingNotes:
      "Isaiah’s ministry belongs especially to the 8th century BC, though interpretation of the book’s final literary formation varies widely.",
    placeWritten: "Judah / Jerusalem",
    setting:
      "Isaiah ministers during a period of political crisis, Assyrian threat, covenant unfaithfulness, and long-range hope for restoration and messianic redemption.",
    audience: "Judah, Israel, and the nations",
    purpose:
      "Isaiah proclaims the holiness of God, calls for repentance, announces judgment, and sets forth a sweeping vision of salvation centered on the coming king and servant.",
    summary:
      "Isaiah proclaims judgment and salvation, emphasizing the holiness of God, the corruption of His people, the promise of a righteous king, the suffering servant, and the future renewal of Zion and the nations.",
    historicalContext:
      "Isaiah speaks into the crisis of Judah under Assyrian pressure while also stretching far beyond his own time into themes of exile, return, messianic hope, and new creation.",
    structure: [
      "Judgment and warnings to Judah and the nations (Isaiah 1–39)",
      "Comfort, redemption, and the servant (Isaiah 40–55)",
      "Final hope, restoration, and new creation (Isaiah 56–66)",
    ],
    keyDoctrines: ["Holiness of God", "Messiah", "Judgment", "Salvation"],
    keyThemes: ["Remnant", "Hope", "Kingdom", "Comfort"],
    majorFigures: ["Isaiah", "Hezekiah", "Servant of the Lord"],
    keyPassages: [
      "Isaiah 6",
      "Isaiah 7:14",
      "Isaiah 9:6–7",
      "Isaiah 40",
      "Isaiah 53",
      "Isaiah 65–66",
    ],
    canonicalImportance:
      "Isaiah is one of the most theologically influential books in all Scripture and is central for messianic prophecy, divine kingship, redemption, and eschatological hope.",
    interpretiveNotes:
      "The book is a major meeting point for prophecy, poetry, judgment, comfort, servant theology, Zion theology, and the Church’s understanding of Christ.",
    liturgicalUse:
      "Isaiah is deeply embedded in Advent, Christmas, Holy Week, and Easter readings, as well as broader worship and catechesis.",
    relatedBooks: ["Matthew", "Luke", "John", "Revelation"],
  }),
  makeBook({
    title: "Jeremiah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-60",
    traditionalAuthor: "Jeremiah with Baruch",
    authorshipNotes:
      "The book is traditionally associated with Jeremiah and his scribe Baruch, who likely helped preserve and transmit the prophet’s words.",
    dateWritten: "Late 7th to early 6th century BC",
    datingNotes:
      "Jeremiah’s ministry spans the final years of Judah before the fall of Jerusalem and continues into the aftermath of destruction.",
    placeWritten: "Judah / Jerusalem / Egypt traditions",
    setting:
      "Jeremiah ministers during one of the most tragic periods in Judah’s history, confronting covenant infidelity, false confidence, and the coming Babylonian judgment.",
    audience: "Judah and the nations",
    purpose:
      "The book calls Judah to repentance, announces inevitable judgment, explains the meaning of exile, and promises a future new covenant.",
    summary:
      "Jeremiah warns of coming judgment, laments Judah’s sin, denounces false religion, and promises a new covenant in which God’s law will be written on the heart.",
    historicalContext:
      "Jeremiah’s ministry unfolds as Assyria wanes, Babylon rises, and Jerusalem moves toward catastrophe. His prophecies interpret national collapse in covenantal terms.",
    structure: [
      "Jeremiah’s call and early oracles (Jeremiah 1–25)",
      "Conflict, suffering, and symbolic actions (Jeremiah 26–45)",
      "Oracles against the nations and conclusion (Jeremiah 46–52)",
    ],
    keyDoctrines: ["Judgment", "New Covenant", "Repentance"],
    keyThemes: ["Weeping", "Warning", "Exile", "Hope"],
    majorFigures: ["Jeremiah", "Baruch", "Zedekiah"],
    keyPassages: [
      "Jeremiah 1",
      "Jeremiah 7",
      "Jeremiah 18",
      "Jeremiah 29:11–14",
      "Jeremiah 31:31–34",
    ],
    canonicalImportance:
      "Jeremiah is crucial for understanding the theology of exile, the collapse of Judah, prophetic suffering, and the promise of the new covenant.",
    interpretiveNotes:
      "The book’s literary form is complex, but its theological force is clear: covenant breach leads to judgment, yet mercy and renewal remain possible in God’s future promise.",
    liturgicalUse:
      "Jeremiah is often used in penitential reflection, covenant theology, and preaching on heart religion and divine faithfulness.",
    relatedBooks: ["Deuteronomy", "2 Kings", "Lamentations", "Hebrews"],
  }),
  makeBook({
    title: "Lamentations",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-45",
    traditionalAuthor: "Traditionally Jeremiah",
    authorshipNotes:
      "Jewish and Christian tradition often linked Lamentations with Jeremiah because of its themes and historical setting, though direct authorship is not certain.",
    dateWritten: "Shortly after the fall of Jerusalem",
    datingNotes:
      "The poems reflect the immediate trauma and grief of Jerusalem’s destruction by Babylon.",
    placeWritten: "Jerusalem / exilic setting",
    setting:
      "Lamentations arises from the ruins of Jerusalem and gives poetic voice to covenant sorrow after judgment.",
    audience: "The people of God in grief",
    purpose:
      "The book teaches God’s people how to mourn judgment honestly while still clinging to divine mercy and hope.",
    summary:
      "Lamentations mourns the destruction of Jerusalem and reflects on suffering, judgment, grief, sin, and hope. Its poetry turns catastrophe into prayerful lament.",
    historicalContext:
      "The fall of Jerusalem in 586 BC shattered the visible symbols of Judah’s life and worship. Lamentations preserves the theological and emotional weight of that disaster.",
    structure: [
      "Five poems of lament",
      "Acrostic and highly ordered poetic grief",
      "Movement between devastation, confession, and hope",
    ],
    keyDoctrines: ["Judgment", "Mercy", "Repentance"],
    keyThemes: ["Grief", "Desolation", "Hope", "Faithfulness"],
    majorFigures: ["Daughter Zion"],
    keyPassages: [
      "Lamentations 1",
      "Lamentations 3:21–33",
      "Lamentations 5",
    ],
    canonicalImportance:
      "Lamentations is one of Scripture’s great books of grief and is essential for theology of suffering, lament, judgment, and faithful mourning.",
    interpretiveNotes:
      "Its literary beauty intensifies its sorrow, showing that biblical faith does not suppress lament but sanctifies it.",
    liturgicalUse:
      "The book has long been used in times of mourning, communal grief, Holy Week reflection, and penitence.",
    relatedBooks: ["Jeremiah", "2 Kings", "Psalms"],
  }),
  makeBook({
    title: "Ezekiel",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-55",
    traditionalAuthor: "Ezekiel the priest-prophet",
    authorshipNotes:
      "The book is traditionally attributed to Ezekiel, whose priestly identity shapes its imagery, symbolism, and temple focus.",
    dateWritten: "Exilic period",
    datingNotes:
      "Ezekiel’s ministry takes place among the exiles in Babylon after the first deportations from Judah.",
    placeWritten: "Babylonian exile",
    setting:
      "Ezekiel prophesies from exile, interpreting Jerusalem’s judgment and later proclaiming restoration, new heart, new spirit, and renewed worship.",
    audience: "Exiles of Judah",
    purpose:
      "The book explains why judgment came, reveals the holiness and glory of God, and sets forth a future vision of restoration and purified worship.",
    summary:
      "Ezekiel proclaims judgment through symbolic actions and visions, then turns toward hope, renewal, resurrection imagery, and the future presence of God among His restored people.",
    historicalContext:
      "Exile raised deep questions about covenant, land, temple, kingship, and divine presence. Ezekiel responds by revealing both God’s severe holiness and His power to restore.",
    structure: [
      "Call and warnings before Jerusalem’s fall (Ezekiel 1–24)",
      "Oracles against the nations (Ezekiel 25–32)",
      "Restoration and temple vision (Ezekiel 33–48)",
    ],
    keyDoctrines: ["Glory of God", "Judgment", "Restoration", "New Heart"],
    keyThemes: ["Visions", "Temple", "Responsibility", "Renewal"],
    majorFigures: ["Ezekiel"],
    keyPassages: [
      "Ezekiel 1",
      "Ezekiel 18",
      "Ezekiel 34",
      "Ezekiel 36:25–28",
      "Ezekiel 37",
      "Ezekiel 47",
    ],
    canonicalImportance:
      "Ezekiel is one of the most symbolically rich books in Scripture and is vital for understanding exile, divine glory, resurrection imagery, and restored worship.",
    interpretiveNotes:
      "Its visionary style requires careful reading, but its theological core is the vindication of God’s holiness and the renewal of His people.",
    liturgicalUse:
      "Ezekiel has often been used in Easter reflection, baptismal renewal, repentance, and contemplation of divine glory.",
    relatedBooks: ["Jeremiah", "Daniel", "Revelation"],
  }),
  makeBook({
    title: "Daniel",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-50",
    traditionalAuthor: "Daniel",
    authorshipNotes:
      "Traditional interpretation identifies Daniel as the central figure and source of the book. Later scholarship often discusses later shaping and apocalyptic development.",
    dateWritten: "Exilic / post-exilic setting",
    datingNotes:
      "The stories are set in the Babylonian and Persian periods, while debates continue regarding the timing of the book’s final form.",
    placeWritten: "Babylon",
    setting:
      "Daniel takes place under foreign imperial rule and presents both court narratives and apocalyptic visions concerning kingdoms and the sovereignty of God.",
    audience: "The covenant people under imperial power",
    purpose:
      "The book strengthens the faithful under pressure by showing that earthly empires rise and fall under God’s sovereign rule and that His kingdom will endure forever.",
    summary:
      "Daniel combines court narratives and apocalyptic visions, emphasizing God’s sovereignty over kingdoms, the endurance of the faithful, and the coming of an everlasting dominion.",
    historicalContext:
      "The experience of exile and imperial domination forms the backdrop for Daniel’s witness to holiness, courage, prayer, and hope under oppression.",
    structure: [
      "Court narratives of faithfulness in exile (Daniel 1–6)",
      "Apocalyptic visions of kingdoms and the end (Daniel 7–12)",
    ],
    keyDoctrines: ["Sovereignty of God", "Resurrection", "Kingdom"],
    keyThemes: ["Exile", "Faithfulness", "Visions", "Deliverance"],
    majorFigures: ["Daniel", "Nebuchadnezzar", "Belshazzar"],
    keyPassages: [
      "Daniel 2",
      "Daniel 3",
      "Daniel 6",
      "Daniel 7",
      "Daniel 9",
      "Daniel 12",
    ],
    canonicalImportance:
      "Daniel is one of the Bible’s central books for apocalyptic hope, faithful endurance in exile, and the eventual triumph of God’s kingdom.",
    interpretiveNotes:
      "The book is foundational for later Jewish and Christian apocalyptic thought and is especially important in the interpretation of the kingdom of God.",
    liturgicalUse:
      "Daniel is often used in teaching on faithfulness under trial, divine sovereignty, resurrection hope, and prayer.",
    relatedBooks: ["Ezekiel", "Matthew", "Revelation"],
  }),
  makeBook({
    title: "Hosea",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-44",
    traditionalAuthor: "Hosea",
    authorshipNotes:
      "The book is traditionally attributed to Hosea, whose prophetic ministry was bound up with symbolic family imagery.",
    dateWritten: "8th century BC",
    datingNotes:
      "Hosea prophesied primarily to the northern kingdom before its fall to Assyria.",
    placeWritten: "Northern kingdom / Israel",
    setting:
      "Hosea ministers during an age of political instability and religious apostasy in Israel.",
    audience: "Israel",
    purpose:
      "The book exposes Israel’s spiritual adultery while proclaiming God’s wounded yet steadfast covenant love.",
    summary:
      "Hosea presents God’s covenant love through the imagery of a wounded marriage, confronting idolatry, judgment, and the possibility of merciful restoration.",
    historicalContext:
      "The northern kingdom was nearing collapse, but Hosea’s message looked beyond judgment to the possibility of return and healing.",
    structure: [
      "Symbolic marriage and children (Hosea 1–3)",
      "Charges, judgment, and appeals to return (Hosea 4–14)",
    ],
    keyDoctrines: ["Covenant Love", "Judgment", "Restoration"],
    keyThemes: ["Faithlessness", "Mercy", "Return", "Love"],
    majorFigures: ["Hosea", "Gomer"],
    keyPassages: ["Hosea 1–3", "Hosea 6:1–6", "Hosea 11", "Hosea 14"],
    canonicalImportance:
      "Hosea provides one of the canon’s most moving depictions of covenant love, infidelity, and divine compassion.",
    interpretiveNotes:
      "Its marriage imagery has shaped both prophetic theology and later reflection on the relationship between God and His people.",
    liturgicalUse:
      "Hosea is widely used in reflection on repentance, mercy, covenant faithfulness, and the love of God.",
    relatedBooks: ["Jeremiah", "Ephesians", "Revelation"],
  }),
  makeBook({
    title: "Joel",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-42",
    traditionalAuthor: "Joel",
    authorshipNotes:
      "Joel is traditionally received as the prophet behind the book, though little is known of his biography outside the text.",
    dateWritten: "Uncertain; traditionally ancient prophetic period",
    datingNotes:
      "The exact date of Joel is debated, but the book’s themes transcend the difficulty of dating and remain theologically central.",
    placeWritten: "Judah",
    setting:
      "Joel uses the imagery of locust devastation and cosmic upheaval to call the people to repentance and hope.",
    audience: "Judah",
    purpose:
      "The book warns of the day of the Lord, summons heartfelt repentance, and promises restoration and the outpouring of the Spirit.",
    summary:
      "Joel uses plague and day-of-the-Lord imagery to call for repentance and promise the Spirit. It moves from devastation and fasting to restoration and eschatological hope.",
    historicalContext:
      "Whether rooted in an actual plague, an invading army, or both, Joel’s message ties present crisis to the larger reality of divine judgment and mercy.",
    structure: [
      "Plague, lament, and call to repentance (Joel 1–2)",
      "Restoration, Spirit, and judgment of the nations (Joel 2–3)",
    ],
    keyDoctrines: ["Day of the Lord", "Repentance", "Spirit"],
    keyThemes: ["Judgment", "Restoration", "Outpouring", "Prayer"],
    majorFigures: ["Joel"],
    keyPassages: ["Joel 1", "Joel 2:12–17", "Joel 2:28–32", "Joel 3"],
    canonicalImportance:
      "Joel is essential for biblical theology of the day of the Lord and became especially important in Acts for understanding the Spirit’s outpouring.",
    interpretiveNotes:
      "The book moves fluidly between historical crisis and eschatological horizon, which is key to interpreting its prophetic force.",
    liturgicalUse:
      "Joel is often used in seasons of fasting, repentance, Pentecost reflection, and prayer for renewal.",
    relatedBooks: ["Acts", "Amos", "Zephaniah"],
  }),
  makeBook({
    title: "Amos",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-43",
    traditionalAuthor: "Amos",
    authorshipNotes:
      "Amos is identified as a shepherd and dresser of sycamore figs, making his prophetic calling especially striking.",
    dateWritten: "8th century BC",
    datingNotes:
      "Amos prophesied during a time of prosperity in the northern kingdom, shortly before judgment would fall.",
    placeWritten: "Judah / ministry to Israel",
    setting:
      "Amos speaks into a culture of wealth, false security, social injustice, and complacent religion.",
    audience: "Israel and surrounding nations",
    purpose:
      "The book announces divine judgment against injustice, hypocrisy, and covenant unfaithfulness while holding out hope for restoration.",
    summary:
      "Amos denounces injustice, false security, and empty worship. His message is uncompromising in its insistence that covenant life requires righteousness and justice.",
    historicalContext:
      "Though materially prosperous, Israel was spiritually corrupt. Amos reveals that outward success cannot shield a people from divine judgment.",
    structure: [
      "Oracles against the nations (Amos 1–2)",
      "Charges against Israel (Amos 3–6)",
      "Visions of judgment and final hope (Amos 7–9)",
    ],
    keyDoctrines: ["Justice", "Judgment", "Righteousness"],
    keyThemes: ["Oppression", "Judgment", "Worship", "Remnant"],
    majorFigures: ["Amos"],
    keyPassages: ["Amos 3:1–2", "Amos 5:21–24", "Amos 7", "Amos 9:11–15"],
    canonicalImportance:
      "Amos is one of Scripture’s clearest prophetic witnesses to social justice grounded in covenant accountability before God.",
    interpretiveNotes:
      "The book strongly rebukes the separation of worship from righteousness and continues to shape theological reflection on justice.",
    liturgicalUse:
      "Amos is often used in preaching on social sin, hypocrisy, judgment, and true worship.",
    relatedBooks: ["Isaiah", "Micah", "James"],
  }),
  makeBook({
    title: "Obadiah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-40",
    width: "w-14",
    traditionalAuthor: "Obadiah",
    authorshipNotes:
      "The prophet Obadiah is otherwise unknown, but his brief book is preserved as a sharp oracle of judgment.",
    dateWritten: "Ancient prophetic period",
    datingNotes:
      "The precise historical setting is debated, but the book is clearly focused on Edom’s pride and violence against Judah.",
    placeWritten: "Judah",
    setting:
      "Obadiah addresses the betrayal and arrogance of Edom in relation to Jerusalem’s suffering.",
    audience: "Judah and Edom",
    purpose:
      "The book proclaims that pride and violence against God’s people invite divine judgment and that Zion will ultimately be vindicated.",
    summary:
      "Obadiah prophesies judgment against Edom and hope for Zion. It is a short but forceful book about pride, betrayal, justice, and restoration.",
    historicalContext:
      "Edom’s hostility toward Judah became a theological symbol of arrogant opposition to God’s covenant people.",
    structure: [
      "Judgment against Edom",
      "The day of the Lord",
      "Restoration of Zion",
    ],
    keyDoctrines: ["Judgment", "Justice", "Kingdom"],
    keyThemes: ["Pride", "Retribution", "Zion", "Restoration"],
    majorFigures: ["Edom", "Jacob"],
    keyPassages: ["Obadiah 1–4", "Obadiah 10–15", "Obadiah 17–21"],
    canonicalImportance:
      "Obadiah, though brief, contributes significantly to biblical themes of pride, judgment, Zion, and the kingdom of the Lord.",
    interpretiveNotes:
      "Its brevity intensifies its message, showing that the smallest prophetic book can still carry major theological weight.",
    liturgicalUse:
      "Obadiah is often used in teaching on pride, justice, and the certainty of divine judgment.",
    relatedBooks: ["Jeremiah", "Amos", "Malachi"],
  }),
  makeBook({
    title: "Jonah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-41",
    traditionalAuthor: "Jonah",
    authorshipNotes:
      "Jonah is presented as both prophet and central figure in the narrative. The book’s genre and narrative style have long prompted rich interpretive discussion.",
    dateWritten: "Ancient prophetic period",
    datingNotes:
      "Though set in the Assyrian context, the final literary presentation may reflect later theological shaping.",
    placeWritten: "Israel / Nineveh setting",
    setting:
      "Jonah moves from Israel to the sea to Nineveh, dramatizing prophetic resistance and divine mercy.",
    audience: "Israel",
    purpose:
      "The book exposes the narrowness of the human heart and reveals God’s compassion toward the nations.",
    summary:
      "Jonah recounts the prophet’s flight, deliverance, preaching in Nineveh, and resentment at God’s mercy. It is a striking narrative about mission, repentance, and compassion.",
    historicalContext:
      "The Assyrian setting gives the story its sharp force, as Nineveh represented a feared and hated foreign power.",
    structure: [
      "Flight and storm (Jonah 1)",
      "Prayer and deliverance (Jonah 2)",
      "Preaching and repentance (Jonah 3)",
      "God’s lesson in mercy (Jonah 4)",
    ],
    keyDoctrines: ["Mercy", "Repentance", "Sovereignty"],
    keyThemes: ["Mission", "Compassion", "Obedience", "Grace"],
    majorFigures: ["Jonah", "The sailors", "Ninevites"],
    keyPassages: ["Jonah 1", "Jonah 2", "Jonah 3:10", "Jonah 4"],
    canonicalImportance:
      "Jonah powerfully broadens Israel’s prophetic horizon by emphasizing God’s concern for the nations and the scandal of mercy.",
    interpretiveNotes:
      "The book is central for biblical mission theology and for later Christian reflection because of Jesus’ appeal to the sign of Jonah.",
    liturgicalUse:
      "Jonah is often used in reflection on repentance, mission, resurrection typology, and divine compassion.",
    relatedBooks: ["Matthew", "Luke", "Acts"],
  }),
  makeBook({
    title: "Micah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-42",
    traditionalAuthor: "Micah",
    authorshipNotes:
      "Micah is traditionally recognized as the prophet whose words address both social corruption and future messianic hope.",
    dateWritten: "8th century BC",
    datingNotes:
      "Micah ministered in the same general era as Isaiah and addressed both Judah and Israel.",
    placeWritten: "Judah",
    setting:
      "Micah speaks into a time of injustice, political corruption, false leadership, and national instability.",
    audience: "Judah and Israel",
    purpose:
      "The book denounces oppression and false religion while holding out hope for restoration and the coming ruler from Bethlehem.",
    summary:
      "Micah alternates between judgment and hope, condemning corruption and promising a ruler from Bethlehem and a future of peace and justice.",
    historicalContext:
      "Like other 8th-century prophets, Micah confronts social sin and covenant betrayal in the shadow of coming judgment.",
    structure: [
      "Judgment against Samaria and Jerusalem",
      "Hope of restoration and future peace",
      "Covenant lawsuit and final mercy",
    ],
    keyDoctrines: ["Justice", "Messianic Hope", "Judgment"],
    keyThemes: ["Bethlehem", "Justice", "Remnant", "Peace"],
    majorFigures: ["Micah"],
    keyPassages: ["Micah 4", "Micah 5:2", "Micah 6:6–8", "Micah 7:18–20"],
    canonicalImportance:
      "Micah is central for its pairing of social justice and messianic promise, especially in relation to the ruler from Bethlehem.",
    interpretiveNotes:
      "Its literary movement between judgment and hope makes it a compact but powerful prophetic book.",
    liturgicalUse:
      "Micah is often used in Advent, justice preaching, and reflection on humility before God.",
    relatedBooks: ["Isaiah", "Matthew", "Luke"],
  }),
  makeBook({
    title: "Nahum",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-40",
    width: "w-14",
    traditionalAuthor: "Nahum",
    authorshipNotes:
      "Nahum is traditionally received as the prophet of Nineveh’s downfall, though little is known about his personal background.",
    dateWritten: "7th century BC",
    datingNotes:
      "The book is tied to the final period before Nineveh’s destruction in 612 BC.",
    placeWritten: "Judah",
    setting:
      "Nahum speaks from the perspective of God’s people awaiting relief from Assyrian oppression.",
    audience: "Judah",
    purpose:
      "The book comforts Judah by declaring that the brutal power of Nineveh will not endure before the justice of God.",
    summary:
      "Nahum announces the fall of Nineveh and the judgment of Assyria. It presents divine wrath not as chaos, but as righteous judgment against violence and oppression.",
    historicalContext:
      "Assyria had terrorized the region for generations. Nahum’s message would have brought both warning and consolation.",
    structure: [
      "The character and wrath of God",
      "The siege and fall of Nineveh",
      "The certainty of judgment",
    ],
    keyDoctrines: ["Judgment", "Justice", "Divine Wrath"],
    keyThemes: ["Vengeance", "Deliverance", "Downfall", "Power"],
    majorFigures: ["Nineveh"],
    keyPassages: ["Nahum 1", "Nahum 2", "Nahum 3"],
    canonicalImportance:
      "Nahum contributes to the theology of divine justice against cruel empires and reminds readers that no worldly power escapes judgment.",
    interpretiveNotes:
      "The book must be read in the context of Assyria’s brutality and in relation to the prophetic vision of God’s righteous rule over nations.",
    liturgicalUse:
      "Nahum is used less often liturgically but remains important for reflection on judgment, justice, and divine rule.",
    relatedBooks: ["Jonah", "Habakkuk", "Revelation"],
  }),
  makeBook({
    title: "Habakkuk",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-41",
    traditionalAuthor: "Habakkuk",
    authorshipNotes:
      "Habakkuk is traditionally understood as the prophet whose dialogue with God forms the heart of the book.",
    dateWritten: "Late 7th century BC",
    datingNotes:
      "The rise of Babylon forms the likely historical setting for Habakkuk’s questioning and the divine response.",
    placeWritten: "Judah",
    setting:
      "Habakkuk looks out on violence, injustice, and the looming threat of Babylon and wrestles with the ways of God.",
    audience: "Judah",
    purpose:
      "The book teaches the faithful how to live by faith amid confusion, delay, and the apparent triumph of wickedness.",
    summary:
      "Habakkuk dialogues with God about evil, judgment, and faith. It moves from bewilderment to trust and ends in one of Scripture’s most powerful confessions of steadfast faith.",
    historicalContext:
      "The prophet’s crisis arises from seeing both internal corruption in Judah and the frightening rise of Babylon as an instrument of judgment.",
    structure: [
      "Habakkuk’s complaints and God’s answers (Habakkuk 1–2)",
      "Prayer of trust and praise (Habakkuk 3)",
    ],
    keyDoctrines: ["Faith", "Justice", "Sovereignty"],
    keyThemes: ["Questioning", "Trust", "Waiting", "Worship"],
    majorFigures: ["Habakkuk"],
    keyPassages: ["Habakkuk 1", "Habakkuk 2:4", "Habakkuk 3"],
    canonicalImportance:
      "Habakkuk is especially important because 'the righteous shall live by faith' becomes a major New Testament theological text.",
    interpretiveNotes:
      "The book models faithful questioning without surrendering reverence and ends in trust rather than full explanation.",
    liturgicalUse:
      "Habakkuk is often used in preaching on faith, waiting, perseverance, and trust amid uncertainty.",
    relatedBooks: ["Romans", "Galatians", "Hebrews"],
  }),
  makeBook({
    title: "Zephaniah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-40",
    width: "w-14",
    traditionalAuthor: "Zephaniah",
    authorshipNotes:
      "Zephaniah is presented as a prophet of royal lineage whose message joins warning and hope.",
    dateWritten: "7th century BC",
    datingNotes:
      "The book likely belongs to the period before Josiah’s reforms, when corruption and syncretism were deeply entrenched.",
    placeWritten: "Judah",
    setting:
      "Zephaniah addresses Judah and the nations under the shadow of the coming day of the Lord.",
    audience: "Judah and the nations",
    purpose:
      "The book warns of sweeping judgment while also promising purification, humble remnant identity, and future rejoicing in God’s salvation.",
    summary:
      "Zephaniah proclaims the day of the Lord in judgment and future restoration. Its message is severe but ultimately hopeful, culminating in the joy of God dwelling among His renewed people.",
    historicalContext:
      "The prophet speaks into a period of religious compromise and moral decay, calling the people to seriousness before divine judgment.",
    structure: [
      "Judgment on Judah and the nations",
      "Call to seek the Lord",
      "Future restoration and rejoicing",
    ],
    keyDoctrines: ["Day of the Lord", "Judgment", "Restoration"],
    keyThemes: ["Purification", "Judgment", "Remnant", "Joy"],
    majorFigures: ["Zephaniah"],
    keyPassages: ["Zephaniah 1", "Zephaniah 2:3", "Zephaniah 3:14–17"],
    canonicalImportance:
      "Zephaniah is a key prophetic witness to the day of the Lord as both terror and joy depending on one’s relation to God.",
    interpretiveNotes:
      "Its compact scope and final movement toward joy make it especially powerful within the Book of the Twelve.",
    liturgicalUse:
      "Zephaniah appears in Advent and repentance themes and in preaching on judgment and joy.",
    relatedBooks: ["Joel", "Malachi", "Revelation"],
  }),
  makeBook({
    title: "Haggai",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-39",
    width: "w-14",
    traditionalAuthor: "Haggai",
    authorshipNotes:
      "Haggai is one of the best historically situated prophets, with messages tied closely to the rebuilding of the temple.",
    dateWritten: "Post-exilic period",
    datingNotes:
      "The book belongs to the early Persian period and is closely connected with the restoration community in Jerusalem.",
    placeWritten: "Jerusalem",
    setting:
      "Haggai addresses returned exiles who had neglected the rebuilding of the temple while focusing on their own concerns.",
    audience: "Returned exiles",
    purpose:
      "The book calls the people to reorder their priorities, rebuild the temple, and trust that God’s glory will yet be revealed.",
    summary:
      "Haggai urges the people to rebuild the temple and reorder their priorities. His brief but forceful ministry links obedience with renewed blessing and future glory.",
    historicalContext:
      "After return from exile, discouragement and delay had stalled the central task of rebuilding the house of God.",
    structure: [
      "Call to rebuild",
      "Encouragement in weakness",
      "Promise of future glory",
      "Blessing after obedience",
    ],
    keyDoctrines: ["Temple", "Obedience", "Blessing"],
    keyThemes: ["Rebuilding", "Priority", "Encouragement", "Glory"],
    majorFigures: ["Haggai", "Zerubbabel", "Joshua"],
    keyPassages: ["Haggai 1", "Haggai 2:6–9", "Haggai 2:20–23"],
    canonicalImportance:
      "Haggai is essential for understanding post-exilic restoration, temple theology, and the relationship between obedience and renewal.",
    interpretiveNotes:
      "Its brevity should not hide its significance. Haggai stands at a major turning point in redemptive history.",
    liturgicalUse:
      "The book is used in reflection on spiritual priorities, rebuilding, and the future glory of God’s dwelling.",
    relatedBooks: ["Ezra", "Zechariah", "Malachi"],
  }),
  makeBook({
    title: "Zechariah",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-46",
    traditionalAuthor: "Zechariah",
    authorshipNotes:
      "Traditionally attributed to Zechariah, the book combines visionary symbolism with strong messianic themes.",
    dateWritten: "Post-exilic period",
    datingNotes:
      "The opening sections are closely dated to the restoration era, while the book’s later sections have generated more interpretive discussion.",
    placeWritten: "Jerusalem",
    setting:
      "Zechariah ministers alongside the rebuilding of the temple and directs the people’s eyes toward future purification, kingship, and divine victory.",
    audience: "Returned exiles",
    purpose:
      "The book encourages the restored community while broadening its horizon to the coming king, priesthood, cleansing, and final restoration.",
    summary:
      "Zechariah combines visions and prophecy to encourage restoration and future messianic hope. It is one of the most symbolically rich and forward-looking prophetic books.",
    historicalContext:
      "The post-exilic community was weak and vulnerable, and Zechariah addressed this moment with both immediate encouragement and eschatological promise.",
    structure: [
      "Night visions and restoration themes (Zechariah 1–8)",
      "Messianic and eschatological oracles (Zechariah 9–14)",
    ],
    keyDoctrines: ["Messiah", "Restoration", "Temple"],
    keyThemes: ["Visions", "Hope", "Kingship", "Purification"],
    majorFigures: ["Zechariah", "Joshua", "Zerubbabel"],
    keyPassages: [
      "Zechariah 3",
      "Zechariah 4",
      "Zechariah 9:9",
      "Zechariah 12:10",
      "Zechariah 13:1",
      "Zechariah 14",
    ],
    canonicalImportance:
      "Zechariah is indispensable for messianic prophecy and is heavily drawn upon in the New Testament passion narratives.",
    interpretiveNotes:
      "Its visionary and symbolic form requires careful attention, but it richly rewards theological reading.",
    liturgicalUse:
      "Zechariah is often used in Advent, Holy Week, and reflection on the king, shepherd, and cleansing fountain.",
    relatedBooks: ["Haggai", "Matthew", "John", "Revelation"],
  }),
  makeBook({
    title: "Malachi",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-41",
    traditionalAuthor: "Malachi",
    authorshipNotes:
      "Malachi is traditionally taken as the prophet’s name, though some have discussed whether it functions more as a title or designation.",
    dateWritten: "Post-exilic period",
    datingNotes:
      "The book belongs to the later post-exilic era and addresses spiritual weariness after the initial return and rebuilding period.",
    placeWritten: "Judah",
    setting:
      "Malachi confronts a restored but spiritually dulled community marked by compromised worship, cynical speech, and covenant laxity.",
    audience: "Post-exilic Judah",
    purpose:
      "The book calls the people back to covenant faithfulness and announces the coming messenger who will prepare the way for the Lord.",
    summary:
      "Malachi rebukes covenant unfaithfulness and points ahead to the coming messenger. It is a fitting close to the prophetic corpus, combining warning, refinement, and expectation.",
    historicalContext:
      "Though back in the land, the people still struggled with apathy, injustice, poor worship, and disappointment, revealing that restoration was not yet consummation.",
    structure: [
      "Disputations over God’s love and the people’s failures",
      "Warnings regarding worship, marriage, and justice",
      "Promise of the coming messenger and day of the Lord",
    ],
    keyDoctrines: ["Covenant Faithfulness", "Judgment", "Preparation"],
    keyThemes: ["Purity", "Offering", "Messenger", "Return"],
    majorFigures: ["Malachi"],
    keyPassages: [
      "Malachi 1",
      "Malachi 2",
      "Malachi 3:1",
      "Malachi 3:16–18",
      "Malachi 4:1–6",
    ],
    canonicalImportance:
      "Malachi forms a crucial bridge between the prophetic age and the New Testament expectation surrounding John the Baptist and the coming of the Lord.",
    interpretiveNotes:
      "Its disputation style gives the book a distinctive rhetorical force, exposing the heart beneath outward religion.",
    liturgicalUse:
      "Malachi is frequently used in Advent and in preaching on worship, covenant faithfulness, and preparation for the Lord’s coming.",
    relatedBooks: ["Haggai", "Zechariah", "Matthew", "Luke"],
  }),

  // GOSPELS
  makeBook({
    title: "Matthew",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Gospels",
    shelf: 3,
    height: "h-52",
    traditionalAuthor: "Matthew the Apostle",
    authorshipNotes:
      "Church tradition strongly associates the Gospel with Matthew the tax collector and apostle. Modern scholarship discusses the Gospel’s compositional development and literary relationship to other Synoptics.",
    dateWritten: "Traditionally placed in the first century AD",
    datingNotes:
      "Most interpretations place Matthew within the first-century apostolic era, though views differ regarding the exact decade and literary setting.",
    placeWritten:
      "Traditionally uncertain; often associated with a Jewish-Christian setting",
    setting:
      "Matthew is rooted in the world of Israel’s Scriptures, messianic expectation, and the formation of the Church under the lordship of Christ.",
    audience:
      "Especially Jewish Christians, though intended for the whole Church",
    purpose:
      "Matthew presents Jesus as the promised Messiah, true son of David, and teacher-king who fulfills the Law and the Prophets and commissions the nations.",
    summary:
      "Matthew presents Jesus Christ as the promised Messiah, the Son of David, and the fulfillment of the Law and the Prophets. It highlights His teaching, miracles, kingdom proclamation, death, resurrection, and universal commission.",
    historicalContext:
      "Matthew emphasizes continuity between the Old Testament and Christ, repeatedly highlighting fulfilled prophecy, covenant continuity, and the kingdom of heaven.",
    structure: [
      "Infancy and beginnings (Matthew 1–4)",
      "Five major teaching blocks with narrative sections throughout",
      "Passion, resurrection, and Great Commission (Matthew 26–28)",
    ],
    keyDoctrines: [
      "Messiahship of Christ",
      "Kingdom of Heaven",
      "Fulfillment",
      "Discipleship",
    ],
    keyThemes: ["Fulfillment", "Teaching", "Kingship", "Judgment"],
    majorFigures: ["Jesus", "John the Baptist", "Peter", "Joseph", "Mary"],
    keyPassages: [
      "Matthew 1",
      "Matthew 5–7",
      "Matthew 13",
      "Matthew 16:13–20",
      "Matthew 24–25",
      "Matthew 28:18–20",
    ],
    canonicalImportance:
      "Matthew is foundational for Christian teaching on fulfillment, discipleship, Church mission, and the identity of Jesus as Israel’s Messiah and universal king.",
    interpretiveNotes:
      "Its strong scriptural texture and teaching structure have made it one of the most influential Gospels in catechesis and ecclesial formation.",
    liturgicalUse:
      "Matthew is deeply embedded in the Church’s liturgical year, catechesis, and preaching, especially through the Sermon on the Mount and passion narrative.",
    relatedBooks: ["Isaiah", "Luke", "Hebrews", "Revelation"],
  }),
  makeBook({
    title: "Mark",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Gospels",
    shelf: 3,
    height: "h-48",
    traditionalAuthor: "John Mark",
    authorshipNotes:
      "Ancient tradition connects this Gospel with John Mark and often links it closely to the preaching and memory of Peter.",
    dateWritten: "First century AD",
    datingNotes:
      "Mark is widely considered one of the earliest Gospels, though exact dating remains debated.",
    placeWritten: "Traditionally associated with Rome",
    setting:
      "Mark presents Jesus in a fast-moving narrative shaped by conflict, wonder, discipleship, and the way of the cross.",
    audience: "Gentile Christians, especially Roman context",
    purpose:
      "The Gospel proclaims Jesus as the Son of God and suffering Messiah, teaching that true discipleship means following Him on the path of the cross.",
    summary:
      "Mark presents Jesus through urgent action, suffering, power, and discipleship. It moves rapidly from public ministry to the passion, emphasizing the cost of following Christ.",
    historicalContext:
      "The Gospel appears suited to believers facing pressure, confusion, and the need to understand that messianic glory comes through suffering.",
    structure: [
      "Beginnings and Galilean ministry (Mark 1–8)",
      "Journey to Jerusalem and teaching on discipleship (Mark 8–10)",
      "Passion, death, and resurrection (Mark 11–16)",
    ],
    keyDoctrines: ["Sonship of Christ", "Discipleship", "Suffering Servant"],
    keyThemes: ["Action", "Authority", "Secrecy", "Cross"],
    majorFigures: ["Jesus", "Peter", "The disciples"],
    keyPassages: [
      "Mark 1:1",
      "Mark 4",
      "Mark 8:27–38",
      "Mark 10:45",
      "Mark 14–15",
      "Mark 16",
    ],
    canonicalImportance:
      "Mark is vital for understanding the suffering Messiah, the failure and restoration of disciples, and the urgency of the Gospel message.",
    interpretiveNotes:
      "Its brevity, vividness, and emphasis on misunderstanding make it uniquely powerful as a narrative of revelation through suffering.",
    liturgicalUse:
      "Mark is frequently used in catechesis on discipleship, Holy Week, and the mystery of Christ’s passion.",
    relatedBooks: ["Isaiah", "Matthew", "Luke"],
  }),
  makeBook({
    title: "Luke",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Gospels",
    shelf: 3,
    height: "h-54",
    traditionalAuthor: "Luke",
    authorshipNotes:
      "Church tradition attributes the Gospel to Luke, companion of Paul and author of Acts. The two-volume structure strongly supports common authorship of Luke-Acts.",
    dateWritten: "First century AD",
    datingNotes:
      "Luke belongs to the apostolic generation and is often dated in relation to Acts and the broader early Christian mission.",
    placeWritten:
      "Traditionally associated with the broader Mediterranean mission",
    setting:
      "Luke presents an orderly account of Jesus’ life, ministry, journey to Jerusalem, death, resurrection, and the beginnings of salvation’s worldwide proclamation.",
    audience: "Theophilus and a wider Gentile-Christian audience",
    purpose:
      "Luke writes to provide certainty regarding the things fulfilled in Christ and to show the universal scope of salvation.",
    summary:
      "Luke emphasizes the orderly account of Jesus’ life, ministry, compassion, death, and resurrection. It highlights joy, prayer, the Holy Spirit, and good news for the lowly and the nations.",
    historicalContext:
      "The Gospel reflects the missionary expansion of Christianity and is particularly attentive to the inclusion of outsiders, women, the poor, and the Gentile world.",
    structure: [
      "Birth narratives and preparation (Luke 1–4)",
      "Galilean ministry and teachings (Luke 4–9)",
      "Journey to Jerusalem (Luke 9–19)",
      "Passion and resurrection (Luke 19–24)",
    ],
    keyDoctrines: ["Salvation", "Incarnation", "Mission"],
    keyThemes: ["Mercy", "Joy", "Prayer", "Reversal"],
    majorFigures: ["Jesus", "Mary", "Zechariah", "Elizabeth", "Theophilus"],
    keyPassages: [
      "Luke 1–2",
      "Luke 4:16–21",
      "Luke 10",
      "Luke 15",
      "Luke 22–24",
    ],
    canonicalImportance:
      "Luke is central for salvation history, universal mission, and the continuity between Jesus’ earthly ministry and the life of the early Church in Acts.",
    interpretiveNotes:
      "Its literary polish and theological breadth make it especially important for understanding the Gospel’s movement from Israel to the nations.",
    liturgicalUse:
      "Luke is foundational in the liturgical calendar, especially for Advent, Christmas, Holy Week, and Easter.",
    relatedBooks: ["Isaiah", "Acts", "John"],
  }),
  makeBook({
    title: "John",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Gospels",
    shelf: 3,
    height: "h-52",
    traditionalAuthor: "John the Apostle",
    authorshipNotes:
      "Ancient Church tradition associates the Gospel with John the Apostle, though the precise relationship between the beloved disciple, authorship, and final editorial form is much discussed.",
    dateWritten: "First century AD",
    datingNotes:
      "John is generally placed later than the Synoptic Gospels within the first-century apostolic period.",
    placeWritten: "Traditionally associated with Ephesus",
    setting:
      "John presents Jesus through signs, discourses, and deeply theological reflection on His identity as the eternal Word made flesh.",
    audience: "The Church broadly",
    purpose:
      "The Gospel is written so that readers may believe that Jesus is the Christ, the Son of God, and by believing have life in His name.",
    summary:
      "John presents Jesus as the eternal Word made flesh and the Son of God in whom believers have life. It emphasizes glory, signs, belief, love, and union with Christ.",
    historicalContext:
      "John reflects the mature theological reflection of the apostolic Church and addresses both belief and unbelief in relation to the identity of Jesus.",
    structure: [
      "Prologue and signs (John 1–12)",
      "Farewell discourse and passion (John 13–20)",
      "Resurrection appearance and epilogue (John 21)",
    ],
    keyDoctrines: ["Divinity of Christ", "Incarnation", "Eternal Life"],
    keyThemes: ["Belief", "Light", "Love", "Glory"],
    majorFigures: ["Jesus", "John the Baptist", "Mary", "Lazarus", "Peter"],
    keyPassages: [
      "John 1:1–18",
      "John 3",
      "John 6",
      "John 10",
      "John 14–17",
      "John 20:30–31",
    ],
    canonicalImportance:
      "John is one of the most theologically influential books in the canon and is central to Christian understanding of Christ’s identity, incarnation, and life-giving union.",
    interpretiveNotes:
      "Its symbolic language, high Christology, and sacramental resonances have made it central in doctrine, spirituality, and worship.",
    liturgicalUse:
      "John is deeply woven into Christmas, Lent, Holy Week, Easter, and sacramental theology across Christian traditions.",
    relatedBooks: ["Genesis", "Isaiah", "1 John", "Revelation"],
  }),

  // ACTS + PAULINE EPISTLES
  makeBook({
    title: "Acts",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-56",
    traditionalAuthor: "Luke",
    authorshipNotes:
      "Acts is traditionally attributed to Luke and is widely read as the second volume of Luke’s Gospel account.",
    dateWritten: "First century AD",
    datingNotes:
      "Acts belongs to the apostolic era and is commonly dated in relation to Luke and the life of Paul.",
    placeWritten:
      "Traditionally associated with the early Church mission setting",
    setting:
      "Acts traces the spread of the Gospel from Jerusalem to Judea, Samaria, and the ends of the earth under the power of the Holy Spirit.",
    audience: "Theophilus and the Church",
    purpose:
      "Acts shows how the risen Christ continues His work through the Spirit and the apostles, establishing the Church and extending the Gospel to the nations.",
    summary:
      "Acts recounts the ascension of Christ, the coming of the Spirit, and the spread of the Gospel from Jerusalem to Rome. It is the foundational narrative of the apostolic Church.",
    historicalContext:
      "The book unfolds in the world of Roman rule, Jewish expectation, persecution, and missionary expansion, showing Christianity’s growth from small Jerusalem beginnings to transnational witness.",
    structure: [
      "Jerusalem church and Pentecost (Acts 1–7)",
      "Expansion through Judea and Samaria (Acts 8–12)",
      "Pauline missions to the nations (Acts 13–28)",
    ],
    keyDoctrines: ["Holy Spirit", "Mission", "Church", "Resurrection Witness"],
    keyThemes: ["Witness", "Expansion", "Persecution", "Unity"],
    majorFigures: ["Peter", "Paul", "Stephen", "Barnabas", "Luke"],
    keyPassages: [
      "Acts 1:8",
      "Acts 2",
      "Acts 9",
      "Acts 10",
      "Acts 15",
      "Acts 17",
      "Acts 28",
    ],
    canonicalImportance:
      "Acts bridges the Gospels and Epistles and is indispensable for understanding apostolic mission, ecclesial formation, and the work of the Spirit.",
    interpretiveNotes:
      "Acts is crucial in discussions of mission, sacramental life, church order, Spirit-empowered witness, and Jew-Gentile inclusion.",
    liturgicalUse:
      "Acts is heavily used in the Easter season, Pentecost, and reflection on the life and mission of the Church.",
    relatedBooks: ["Luke", "Romans", "1 Corinthians", "Galatians"],
  }),
  makeBook({
    title: "Romans",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Romans is universally recognized as one of Paul’s great letters and one of the clearest windows into his theological thought.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter is usually situated during Paul’s missionary activity near the end of his eastern Mediterranean ministry.",
    placeWritten: "Corinth traditionally",
    setting:
      "Romans addresses a mixed Jewish-Gentile church in the imperial center of Rome and lays out Paul’s gospel before his hoped-for future mission westward.",
    audience: "The Church in Rome",
    purpose:
      "Paul writes to explain the Gospel, strengthen unity in the Church, and show the righteousness of God in salvation history.",
    summary:
      "Romans presents Paul’s fullest exposition of the Gospel, righteousness, grace, faith, union with Christ, Israel, and life in the Spirit. It is one of the most influential theological books in Christian history.",
    historicalContext:
      "The letter engages the universal problem of sin, the role of the law, the inclusion of Gentiles, and the place of Israel in God’s saving plan.",
    structure: [
      "Sin and justification (Romans 1–5)",
      "Union with Christ and life in the Spirit (Romans 6–8)",
      "Israel and God’s purposes (Romans 9–11)",
      "Christian ethics and community (Romans 12–16)",
    ],
    keyDoctrines: ["Justification", "Grace", "Sin", "Sanctification"],
    keyThemes: ["Faith", "Gospel", "Israel", "New Life"],
    majorFigures: ["Paul", "Abraham", "Adam", "Christ"],
    keyPassages: [
      "Romans 1:16–17",
      "Romans 3:21–26",
      "Romans 5",
      "Romans 6",
      "Romans 8",
      "Romans 12",
    ],
    canonicalImportance:
      "Romans has profoundly shaped Christian theology on sin, grace, justification, sanctification, and salvation history.",
    interpretiveNotes:
      "It remains central in theological debates across Christian traditions and must be read carefully as both doctrinal exposition and pastoral letter.",
    liturgicalUse:
      "Romans is used extensively in catechesis, preaching, doctrinal teaching, and reflection on baptism and sanctification.",
    relatedBooks: ["Genesis", "Galatians", "Hebrews", "James"],
  }),
  makeBook({
    title: "1 Corinthians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    traditionalAuthor: "Paul",
    authorshipNotes:
      "1 Corinthians is a Pauline letter written into a complex and troubled local church situation.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter reflects Paul’s ongoing pastoral relationship with the church at Corinth during his missionary labors.",
    placeWritten: "Ephesus",
    setting:
      "Corinth was a major urban center marked by status competition, immorality, factionalism, and social complexity.",
    audience: "The Church in Corinth",
    purpose:
      "Paul writes to correct disorder, answer questions, and re-center the church on the wisdom and holiness of Christ crucified.",
    summary:
      "1 Corinthians addresses division, immorality, worship, spiritual gifts, the Lord’s Supper, and the resurrection. It is pastoral, corrective, and deeply theological.",
    historicalContext:
      "The Corinthian church struggled to embody holiness and unity in a socially fractured and morally permissive setting.",
    structure: [
      "Divisions and moral disorder (1 Corinthians 1–6)",
      "Marriage, liberty, and worship issues (1 Corinthians 7–14)",
      "Resurrection and concluding matters (1 Corinthians 15–16)",
    ],
    keyDoctrines: [
      "Church Order",
      "Resurrection",
      "Holiness",
      "Spiritual Gifts",
    ],
    keyThemes: ["Unity", "Purity", "Love", "Resurrection"],
    majorFigures: ["Paul", "Apollos", "Cephas"],
    keyPassages: [
      "1 Corinthians 1:18–31",
      "1 Corinthians 6",
      "1 Corinthians 10–11",
      "1 Corinthians 13",
      "1 Corinthians 15",
    ],
    canonicalImportance:
      "1 Corinthians is indispensable for understanding ecclesial life, sacramental practice, holiness, love, and resurrection hope.",
    interpretiveNotes:
      "Many major debates about worship, sacraments, ministry, and spiritual gifts return repeatedly to this letter.",
    liturgicalUse:
      "It is frequently used in weddings, teaching on love, Eucharistic reflection, and Easter preaching on resurrection.",
    relatedBooks: ["Acts", "2 Corinthians", "Romans"],
  }),
  makeBook({
    title: "2 Corinthians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    traditionalAuthor: "Paul",
    authorshipNotes:
      "2 Corinthians bears unmistakably Pauline marks and may reflect multiple stages of correspondence woven into one final canonical letter.",
    dateWritten: "First century AD",
    datingNotes:
      "It belongs to the turbulent period of Paul’s strained but enduring relationship with the Corinthian church.",
    placeWritten: "Macedonia traditionally",
    setting:
      "The letter arises from conflict, reconciliation, criticism of Paul’s apostleship, and the broader mission to the Gentiles.",
    audience: "The Church in Corinth",
    purpose:
      "Paul defends his apostolic ministry, encourages reconciliation, and teaches that divine power is made perfect in weakness.",
    summary:
      "2 Corinthians reveals Paul’s ministry, suffering, weakness, comfort, generosity, and apostolic defense. It is one of the most personal letters in the New Testament.",
    historicalContext:
      "The letter reflects the relational wounds and theological misunderstandings that arose in Corinth after earlier conflict.",
    structure: [
      "Comfort and ministry of reconciliation (2 Corinthians 1–7)",
      "Collection for the saints (2 Corinthians 8–9)",
      "Defense of apostolic ministry (2 Corinthians 10–13)",
    ],
    keyDoctrines: ["Ministry", "Reconciliation", "Grace", "Power in Weakness"],
    keyThemes: ["Comfort", "Integrity", "Generosity", "Weakness"],
    majorFigures: ["Paul", "Titus"],
    keyPassages: [
      "2 Corinthians 3",
      "2 Corinthians 4",
      "2 Corinthians 5:17–21",
      "2 Corinthians 8–9",
      "2 Corinthians 12:7–10",
    ],
    canonicalImportance:
      "2 Corinthians gives one of the deepest apostolic reflections on suffering, ministry, reconciliation, and divine strength in weakness.",
    interpretiveNotes:
      "Its emotional intensity and rhetorical shifts make it uniquely revealing of the heart of apostolic ministry.",
    liturgicalUse:
      "The letter is often used in pastoral theology, reflection on suffering, stewardship, and the ministry of reconciliation.",
    relatedBooks: ["1 Corinthians", "Galatians", "Philippians"],
  }),
  makeBook({
    title: "Galatians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Galatians is one of Paul’s most forceful and unmistakably personal letters, defending the Gospel against distortion.",
    dateWritten: "First century AD",
    datingNotes:
      "It likely belongs to an early and highly contested stage of Paul’s ministry among Gentile churches.",
    placeWritten: "Early missionary context",
    setting:
      "Galatians addresses churches pressured by teachers who insisted that Gentile believers submit to the Mosaic law as necessary for full covenant standing.",
    audience: "Churches of Galatia",
    purpose:
      "Paul writes to defend justification by faith, preserve Gospel freedom, and insist that life in Christ is lived by the Spirit rather than by legal bondage.",
    summary:
      "Galatians defends the Gospel of justification by faith apart from works of the law. It is passionate, polemical, and foundational for Christian teaching on grace and freedom.",
    historicalContext:
      "The letter belongs to the early struggle over the inclusion of Gentiles and the continuing role of the Mosaic law in the new covenant community.",
    structure: [
      "Defense of apostolic Gospel (Galatians 1–2)",
      "Justification and promise (Galatians 3–4)",
      "Freedom and life in the Spirit (Galatians 5–6)",
    ],
    keyDoctrines: ["Justification", "Grace", "Freedom", "Spirit"],
    keyThemes: ["Faith", "Law", "Promise", "Adoption"],
    majorFigures: ["Paul", "Peter", "Abraham"],
    keyPassages: [
      "Galatians 1",
      "Galatians 2:15–21",
      "Galatians 3",
      "Galatians 4:4–7",
      "Galatians 5:1",
      "Galatians 5:16–26",
    ],
    canonicalImportance:
      "Galatians is one of the Church’s defining texts on grace, justification, Christian liberty, and life in the Spirit.",
    interpretiveNotes:
      "The letter is central in debates on law and Gospel, covenant continuity, and the relationship between faith and works.",
    liturgicalUse:
      "Galatians is often used in catechesis, preaching on grace and liberty, and reflection on the fruit of the Spirit.",
    relatedBooks: ["Romans", "Acts", "Philippians"],
  }),
  makeBook({
    title: "Ephesians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    traditionalAuthor: "Paul",
    authorshipNotes:
      "The letter is traditionally attributed to Paul and has long been treasured for its majestic vision of Christ and the Church.",
    dateWritten: "First century AD",
    datingNotes:
      "It is commonly associated with Paul’s imprisonment and may have circulated more broadly than a single local congregation.",
    placeWritten: "Prison epistle setting",
    setting:
      "Ephesians presents the Church in cosmic perspective, emphasizing God’s eternal purpose in Christ and the unity of Jew and Gentile in one body.",
    audience: "The Church",
    purpose:
      "The letter strengthens believers in their identity in Christ and calls them to live in unity, holiness, love, and spiritual readiness.",
    summary:
      "Ephesians highlights union with Christ, the Church, grace, reconciliation, and spiritual warfare. It is one of the New Testament’s grandest visions of God’s saving purpose.",
    historicalContext:
      "The letter speaks into the life of the early Church as it learns to understand itself as a new humanity brought near in Christ.",
    structure: [
      "Blessing and theological vision (Ephesians 1–3)",
      "Christian conduct and maturity (Ephesians 4–6)",
    ],
    keyDoctrines: ["Election", "Grace", "Church", "Union with Christ"],
    keyThemes: ["Unity", "Maturity", "Mystery", "Armor of God"],
    majorFigures: ["Paul", "Christ", "The Church"],
    keyPassages: [
      "Ephesians 1",
      "Ephesians 2:1–22",
      "Ephesians 3",
      "Ephesians 4",
      "Ephesians 5",
      "Ephesians 6:10–20",
    ],
    canonicalImportance:
      "Ephesians is central for ecclesiology, union with Christ, salvation by grace, and the cosmic scope of redemption.",
    interpretiveNotes:
      "Its rich theological language has made it one of the most beloved and deeply mined Pauline letters in Christian tradition.",
    liturgicalUse:
      "The letter is frequently used in teaching on salvation, marriage, Church unity, and spiritual warfare.",
    relatedBooks: ["John", "Colossians", "Acts"],
  }),
  makeBook({
    title: "Philippians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Philippians is a deeply personal Pauline letter reflecting affection, partnership, and pastoral concern.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to Paul’s imprisonment and reflects both hardship and joy.",
    placeWritten: "Prison epistle setting",
    setting:
      "Paul writes to a supportive church with whom he shares deep bonds of partnership in the Gospel.",
    audience: "The Church in Philippi",
    purpose:
      "The letter calls believers to joy, humility, steadfastness, and Christ-centeredness in all circumstances.",
    summary:
      "Philippians is a joyful letter about Christ, humility, perseverance, contentment, and partnership in the Gospel. It is warm, pastoral, and deeply Christ-centered.",
    historicalContext:
      "The letter reflects a mature relationship between apostle and congregation and bears witness to Christian joy amid imprisonment and uncertainty.",
    structure: [
      "Thanksgiving and Gospel partnership (Philippians 1)",
      "Humility and the mind of Christ (Philippians 2)",
      "Pressing on toward the goal (Philippians 3)",
      "Peace, contentment, and final thanks (Philippians 4)",
    ],
    keyDoctrines: ["Christology", "Sanctification", "Perseverance"],
    keyThemes: ["Joy", "Humility", "Partnership", "Peace"],
    majorFigures: ["Paul", "Timothy", "Epaphroditus", "Christ"],
    keyPassages: [
      "Philippians 1:21",
      "Philippians 2:5–11",
      "Philippians 3:7–14",
      "Philippians 4:4–13",
    ],
    canonicalImportance:
      "Philippians is cherished for its vision of Christ’s humility and exaltation and for its witness to joy in the midst of suffering.",
    interpretiveNotes:
      "The Christ hymn in chapter 2 is especially significant for theology of incarnation, obedience, and exaltation.",
    liturgicalUse:
      "Philippians is widely used in teaching on joy, humility, Christlikeness, and spiritual perseverance.",
    relatedBooks: ["Acts", "Ephesians", "Colossians"],
  }),
  makeBook({
    title: "Colossians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Traditionally attributed to Paul, Colossians is closely related in tone and theology to Ephesians.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter is commonly associated with Paul’s imprisonment and with concerns over false teaching.",
    placeWritten: "Prison epistle setting",
    setting:
      "Colossians addresses a church facing teachings that threatened to diminish the sufficiency and supremacy of Christ.",
    audience: "The Church in Colossae",
    purpose:
      "The letter exalts Christ above all powers and philosophies and calls believers to live in the fullness they already have in Him.",
    summary:
      "Colossians proclaims the supremacy and sufficiency of Christ over all creation, powers, and spiritual pretensions. It is a concise but majestic Christ-centered epistle.",
    historicalContext:
      "The letter confronts a confusing mix of teachings involving asceticism, spirituality, and diminished Christology.",
    structure: [
      "Christ’s supremacy and Gospel prayer (Colossians 1)",
      "Warning against false teaching (Colossians 2)",
      "New life and Christian conduct (Colossians 3–4)",
    ],
    keyDoctrines: ["Supremacy of Christ", "Fullness", "Union with Christ"],
    keyThemes: ["Preeminence", "Maturity", "Truth", "New Life"],
    majorFigures: ["Paul", "Christ", "Epaphras"],
    keyPassages: [
      "Colossians 1:15–20",
      "Colossians 2",
      "Colossians 3:1–17",
    ],
    canonicalImportance:
      "Colossians is one of the New Testament’s clearest witnesses to the cosmic lordship and fullness of Christ.",
    interpretiveNotes:
      "Its theological force lies in the way it counters error not mainly by argument alone, but by magnifying Christ.",
    liturgicalUse:
      "Colossians is often used in teaching on Christology, baptismal identity, holiness, and the Christian household.",
    relatedBooks: ["Ephesians", "John", "Hebrews"],
  }),
  makeBook({
    title: "1 Thessalonians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-46",
    traditionalAuthor: "Paul",
    authorshipNotes:
      "This is one of Paul’s earliest letters and reflects his tender pastoral concern for a young church.",
    dateWritten: "First century AD",
    datingNotes:
      "It is commonly regarded as one of the earliest New Testament writings.",
    placeWritten: "Corinth traditionally",
    setting:
      "The Thessalonian believers had received the Gospel amid affliction and needed encouragement in holiness and hope.",
    audience: "The Church in Thessalonica",
    purpose:
      "Paul writes to strengthen a young church in persecution and to instruct them regarding holiness and Christ’s return.",
    summary:
      "1 Thessalonians encourages faithfulness, holiness, and hope in Christ’s return. It is warm, pastoral, and full of encouragement.",
    historicalContext:
      "As an early Christian community formed in a pagan environment, the Thessalonians needed guidance in moral life and eschatological hope.",
    structure: [
      "Thanksgiving and memory of ministry (1 Thessalonians 1–3)",
      "Holy living and hope in Christ’s return (1 Thessalonians 4–5)",
    ],
    keyDoctrines: ["Sanctification", "Second Coming", "Hope"],
    keyThemes: ["Encouragement", "Purity", "Watchfulness", "Comfort"],
    majorFigures: ["Paul", "Silas", "Timothy"],
    keyPassages: [
      "1 Thessalonians 1",
      "1 Thessalonians 4:13–18",
      "1 Thessalonians 5:1–11",
      "1 Thessalonians 5:16–24",
    ],
    canonicalImportance:
      "The letter is key for understanding early Christian hope, pastoral care, and holy living in expectation of the Lord’s return.",
    interpretiveNotes:
      "It must be read as both a missionary letter of affection and an early witness to Christian eschatology.",
    liturgicalUse:
      "It is often used in funerals, Advent reflection, and teaching on hope and holy readiness.",
    relatedBooks: ["Acts", "2 Thessalonians", "1 Corinthians"],
  }),
  makeBook({
    title: "2 Thessalonians",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-45",
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Traditionally attributed to Paul, the letter continues and clarifies the pastoral concerns raised in 1 Thessalonians.",
    dateWritten: "First century AD",
    datingNotes:
      "It likely follows relatively soon after 1 Thessalonians, though exact chronology is debated.",
    placeWritten: "Corinth traditionally",
    setting:
      "The church needed correction regarding misunderstandings about the day of the Lord and needed exhortation toward steadfastness and discipline.",
    audience: "The Church in Thessalonica",
    purpose:
      "The letter clarifies eschatological confusion and calls believers to patient endurance, disciplined work, and confidence in divine justice.",
    summary:
      "2 Thessalonians clarifies misunderstandings about the day of the Lord and encourages steadfastness amid persecution and confusion.",
    historicalContext:
      "False reports or misreadings regarding the nearness of the end appear to have unsettled the church and contributed to idleness.",
    structure: [
      "Encouragement under persecution (2 Thessalonians 1)",
      "Clarification about the day of the Lord (2 Thessalonians 2)",
      "Exhortation to orderly life (2 Thessalonians 3)",
    ],
    keyDoctrines: ["Second Coming", "Judgment", "Perseverance"],
    keyThemes: ["Steadfastness", "Order", "Hope", "Correction"],
    majorFigures: ["Paul"],
    keyPassages: [
      "2 Thessalonians 1",
      "2 Thessalonians 2",
      "2 Thessalonians 3:6–15",
    ],
    canonicalImportance:
      "2 Thessalonians is important for Christian eschatology, pastoral stability, and the call to endure without panic or disorder.",
    interpretiveNotes:
      "The letter has been central in debates over apocalyptic expectation and the interpretation of end-time opposition.",
    liturgicalUse:
      "It is often used in teaching on perseverance, discernment, and steady faithfulness amid troubled times.",
    relatedBooks: ["1 Thessalonians", "Daniel", "Revelation"],
  }),
    makeBook({
    title: "1 Timothy",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-44",
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Traditionally received as a Pauline pastoral letter to Timothy, focused on doctrine, leadership, and church order.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to the pastoral phase of apostolic ministry and reflects concerns about teaching and ecclesial structure.",
    placeWritten: "Traditional setting uncertain",
    setting:
      "Timothy is ministering in Ephesus amid false teaching, disorder, and the need for sound leadership.",
    audience: "Timothy and the wider Church",
    purpose:
      "Paul writes to instruct Timothy in guarding sound doctrine, ordering the church, and modeling godly leadership.",
    summary:
      "1 Timothy addresses false teaching, prayer, worship, qualifications for leaders, pastoral conduct, and Christian life in the household of God.",
    historicalContext:
      "The letter reflects the maturing life of the early Church, with increasing need for order, doctrinal clarity, and recognized leadership.",
    structure: [
      "Warning against false teaching",
      "Prayer, worship, and church conduct",
      "Qualifications for overseers and deacons",
      "Pastoral instruction and godliness",
    ],
    keyDoctrines: ["Church Order", "Sound Doctrine", "Godliness"],
    keyThemes: ["Leadership", "Truth", "Discipline", "Piety"],
    majorFigures: ["Paul", "Timothy"],
    keyPassages: [
      "1 Timothy 1:3–11",
      "1 Timothy 2",
      "1 Timothy 3",
      "1 Timothy 4:12",
      "1 Timothy 6",
    ],
    canonicalImportance:
      "1 Timothy is one of the New Testament’s most important texts for ecclesial order, pastoral theology, and the public life of the Church.",
    interpretiveNotes:
      "The letter is central in discussions of church office, teaching authority, worship, and pastoral character.",
    liturgicalUse:
      "It is frequently used in ordination settings, pastoral reflection, and teaching on leadership and holiness.",
    relatedBooks: ["2 Timothy", "Titus", "Acts"],
  }),
  makeBook({
    title: "2 Timothy",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-44",
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Traditionally understood as Paul’s final canonical letter, written with unusual personal warmth and urgency.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter is often associated with Paul’s final imprisonment and anticipates his death.",
    placeWritten: "Traditionally Rome",
    setting:
      "Paul writes from suffering and apparent isolation, urging Timothy to remain steadfast in the Gospel and ministry.",
    audience: "Timothy and the wider Church",
    purpose:
      "The letter encourages endurance, fidelity to apostolic teaching, and courage in ministry despite suffering.",
    summary:
      "2 Timothy is a moving final exhortation to perseverance, doctrinal faithfulness, endurance in suffering, and confidence in the God-breathed Scriptures.",
    historicalContext:
      "The letter reflects a period of heightened pressure, apostolic suffering, and concern for faithful transmission of the Gospel.",
    structure: [
      "Call to courage and endurance",
      "Guard the deposit of truth",
      "Endure hardship as a servant of Christ",
      "Final personal appeals and farewell",
    ],
    keyDoctrines: ["Perseverance", "Scripture", "Faithfulness"],
    keyThemes: ["Endurance", "Legacy", "Suffering", "Truth"],
    majorFigures: ["Paul", "Timothy"],
    keyPassages: [
      "2 Timothy 1",
      "2 Timothy 2:1–13",
      "2 Timothy 3:14–17",
      "2 Timothy 4:6–8",
    ],
    canonicalImportance:
      "2 Timothy is foundational for Christian reflection on perseverance, ministry, Scripture, and apostolic succession of teaching.",
    interpretiveNotes:
      "Its emotional tone and finality make it one of the most treasured pastoral writings in the New Testament.",
    liturgicalUse:
      "It is often read in ordinations, funerals, and contexts of ministry encouragement and perseverance.",
    relatedBooks: ["1 Timothy", "Titus", "Philippians"],
  }),
  makeBook({
    title: "Titus",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-42",
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Titus is traditionally read as a Pauline pastoral letter with strong emphasis on order, doctrine, and good works.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to the pastoral period and is closely related in content to 1 Timothy.",
    placeWritten: "Traditional setting uncertain",
    setting:
      "Titus is laboring in Crete, where the churches need stronger structure, disciplined leadership, and sound teaching.",
    audience: "Titus and the churches in Crete",
    purpose:
      "The letter aims to establish healthy churches through qualified elders, sound doctrine, and lives adorned with good works.",
    summary:
      "Titus emphasizes church order, doctrinal integrity, godly character, and the transforming grace of God that trains believers for holy living.",
    historicalContext:
      "The letter reflects the ongoing challenge of organizing young churches in morally difficult cultural settings.",
    structure: [
      "Elders and sound teaching",
      "Instruction for different groups in the Church",
      "Grace, good works, and final instructions",
    ],
    keyDoctrines: ["Grace", "Church Order", "Good Works"],
    keyThemes: ["Leadership", "Holiness", "Instruction", "Witness"],
    majorFigures: ["Paul", "Titus"],
    keyPassages: [
      "Titus 1",
      "Titus 2:11–14",
      "Titus 3:3–8",
    ],
    canonicalImportance:
      "Titus is key for understanding the relationship between grace, doctrine, visible order, and Christian witness.",
    interpretiveNotes:
      "The letter’s repeated concern for good works is inseparable from its strong insistence on grace and sound teaching.",
    liturgicalUse:
      "It is frequently used in pastoral theology, teaching on grace, and reflection on church leadership.",
    relatedBooks: ["1 Timothy", "2 Timothy", "Ephesians"],
  }),
  makeBook({
    title: "Philemon",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-38",
    width: "w-14",
    traditionalAuthor: "Paul",
    authorshipNotes:
      "Philemon is one of the most personal and situational of Paul’s letters, yet its theological implications are far-reaching.",
    dateWritten: "First century AD",
    datingNotes:
      "It is usually associated with Paul’s imprisonment and often read alongside Colossians.",
    placeWritten: "Prison epistle setting",
    setting:
      "Paul writes regarding Onesimus and appeals to Philemon on the basis of Christian brotherhood and love.",
    audience: "Philemon, Apphia, Archippus, and the church in his house",
    purpose:
      "The letter seeks reconciliation and urges that Christian identity transform social relationships.",
    summary:
      "Philemon is a brief but powerful appeal for mercy, reconciliation, and brotherly reception in Christ.",
    historicalContext:
      "The letter reflects the realities of the ancient household while revealing how the Gospel reorders relationships from within.",
    structure: [
      "Greeting and thanksgiving",
      "Appeal on behalf of Onesimus",
      "Confidence and final greetings",
    ],
    keyDoctrines: ["Reconciliation", "Brotherhood in Christ", "Grace"],
    keyThemes: ["Mercy", "Appeal", "Transformation", "Communion"],
    majorFigures: ["Paul", "Philemon", "Onesimus"],
    keyPassages: ["Philemon 8–21"],
    canonicalImportance:
      "Philemon shows the moral and relational implications of the Gospel in a concrete and deeply personal way.",
    interpretiveNotes:
      "Though brief, the letter is important for Christian ethics, social theology, and the nature of reconciliation.",
    liturgicalUse:
      "It is often used in reflection on forgiveness, Christian fellowship, and the power of grace in relationships.",
    relatedBooks: ["Colossians", "Ephesians", "Luke"],
  }),
  makeBook({
    title: "Hebrews",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-52",
    traditionalAuthor: "Traditionally associated with Paul in some traditions; authorship uncertain",
    authorshipNotes:
      "The Church has long treasured Hebrews as canonical and apostolic in teaching, though its precise human authorship remains uncertain.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to the apostolic age and reflects a community facing pressure, weariness, and temptation to fall away.",
    placeWritten: "Traditional setting uncertain",
    setting:
      "Hebrews addresses believers deeply shaped by Israel’s Scriptures, temple patterns, priesthood, and sacrificial categories.",
    audience: "A Christian community under pressure",
    purpose:
      "The letter urges believers to persevere by showing the absolute superiority of Christ as Son, priest, sacrifice, and mediator of the new covenant.",
    summary:
      "Hebrews presents Christ as greater than angels, Moses, Aaron, and the old covenant sacrificial system. It is one of the New Testament’s most profound books on priesthood, sacrifice, and perseverance.",
    historicalContext:
      "The audience appears tempted by fatigue, fear, and possible retreat. Hebrews responds by setting forth the glory and finality of Christ.",
    structure: [
      "The supremacy of the Son",
      "Warnings against unbelief",
      "Christ the great high priest",
      "The better covenant and sacrifice",
      "Faith, endurance, and closing exhortations",
    ],
    keyDoctrines: ["Priesthood of Christ", "New Covenant", "Perseverance", "Atonement"],
    keyThemes: ["Superiority", "Fulfillment", "Access to God", "Endurance"],
    majorFigures: ["Jesus", "Moses", "Aaron", "Melchizedek"],
    keyPassages: [
      "Hebrews 1",
      "Hebrews 4:14–16",
      "Hebrews 7",
      "Hebrews 9–10",
      "Hebrews 11",
      "Hebrews 12",
    ],
    canonicalImportance:
      "Hebrews is indispensable for understanding the fulfillment of the Old Testament in Christ, especially in priesthood, sacrifice, covenant, and worship.",
    interpretiveNotes:
      "It is one of the great theological bridges between Old and New Testaments and has profoundly shaped Christian doctrine and worship.",
    liturgicalUse:
      "Hebrews is widely used in Holy Week, Ascension, Eucharistic theology, and teaching on perseverance.",
    relatedBooks: ["Leviticus", "Psalms", "Romans", "Revelation"],
  }),
  makeBook({
    title: "James",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-42",
    traditionalAuthor: "James",
    authorshipNotes:
      "Tradition commonly identifies the author as James the brother of the Lord and leader in the Jerusalem church.",
    dateWritten: "First century AD",
    datingNotes:
      "James is often considered one of the earliest New Testament letters, though exact dating remains debated.",
    placeWritten: "Likely Jerusalem or related early Church setting",
    setting:
      "The letter addresses scattered believers facing trials, temptations, partiality, and failures in speech and obedience.",
    audience: "The twelve tribes in the Dispersion / Jewish Christians broadly",
    purpose:
      "James calls believers to embodied wisdom, active faith, self-control, and wholehearted obedience.",
    summary:
      "James stresses practical godliness, wise speech, endurance in trial, care for the poor, and the inseparability of true faith and faithful action.",
    historicalContext:
      "The letter reflects an early Christian setting still deeply connected to Jewish wisdom and moral exhortation.",
    structure: [
      "Trials, wisdom, and hearing the word",
      "Faith and works",
      "Speech, wisdom, and worldliness",
      "Patience, prayer, and restoration",
    ],
    keyDoctrines: ["Faith and Works", "Wisdom", "Perseverance"],
    keyThemes: ["Integrity", "Speech", "Justice", "Obedience"],
    majorFigures: ["James", "Abraham", "Rahab", "Elijah"],
    keyPassages: [
      "James 1",
      "James 2:14–26",
      "James 3",
      "James 5:13–20",
    ],
    canonicalImportance:
      "James is central for moral theology, practical holiness, and the relationship between professed faith and lived obedience.",
    interpretiveNotes:
      "Its teaching on faith and works must be read in harmony with Paul, since James attacks dead faith rather than living trust in Christ.",
    liturgicalUse:
      "It is often used in teaching on Christian ethics, speech, prayer, anointing, and care for the poor.",
    relatedBooks: ["Proverbs", "Matthew", "Romans"],
  }),
  makeBook({
    title: "1 Peter",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-44",
    traditionalAuthor: "Peter",
    authorshipNotes:
      "Traditionally attributed to the apostle Peter, the letter bears strong pastoral and scriptural depth directed to suffering believers.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to the apostolic period and reflects growing pressure upon Christian communities.",
    placeWritten: "Traditionally associated with 'Babylon' / Rome",
    setting:
      "1 Peter addresses believers living as exiles in the world, facing suffering while called to holy witness.",
    audience: "Elect exiles in various regions of Asia Minor",
    purpose:
      "The letter strengthens believers in suffering by grounding them in their identity in Christ, living hope, and future inheritance.",
    summary:
      "1 Peter teaches holy living, endurance in suffering, the priestly identity of the Church, and hope grounded in the resurrection of Christ.",
    historicalContext:
      "Christians were learning how to endure social marginalization and hostility without losing holiness, hope, or charity.",
    structure: [
      "New birth and living hope",
      "Holy identity and witness",
      "Suffering after the pattern of Christ",
      "Shepherding and steadfastness",
    ],
    keyDoctrines: ["Hope", "Holiness", "Suffering with Christ", "Priesthood of Believers"],
    keyThemes: ["Exile", "Witness", "Purity", "Perseverance"],
    majorFigures: ["Peter", "Christ", "Sarah", "Noah"],
    keyPassages: [
      "1 Peter 1",
      "1 Peter 2:4–12",
      "1 Peter 2:21–25",
      "1 Peter 3",
      "1 Peter 5",
    ],
    canonicalImportance:
      "1 Peter is foundational for Christian identity as a pilgrim people, a holy priesthood, and a community formed by Christ’s suffering and resurrection.",
    interpretiveNotes:
      "The letter is especially rich in Old Testament imagery and ecclesial identity language.",
    liturgicalUse:
      "It is often used in Easter season, baptismal reflection, and teaching on suffering and holiness.",
    relatedBooks: ["Exodus", "Isaiah", "Hebrews"],
  }),
  makeBook({
    title: "2 Peter",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-42",
    traditionalAuthor: "Peter",
    authorshipNotes:
      "Traditionally received as Petrine, though its style and historical questions have led to extended discussion in scholarship.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter is positioned near the end of apostolic witness and is concerned with truth, memory, and steadfastness.",
    placeWritten: "Traditional setting uncertain",
    setting:
      "The letter warns against false teachers, moral corruption, and skepticism regarding the Lord’s return.",
    audience: "Believers needing doctrinal and moral vigilance",
    purpose:
      "2 Peter urges growth in holiness, remembrance of apostolic teaching, and confidence in the certainty of divine judgment and promise.",
    summary:
      "2 Peter warns against false teachers, calls believers to grow in virtue, and reaffirms the certainty of Christ’s coming and final judgment.",
    historicalContext:
      "The letter reflects concern for the Church’s stability as false teaching and moral laxity threaten apostolic faithfulness.",
    structure: [
      "Call to virtue and remembrance",
      "Warning against false teachers",
      "The day of the Lord and steadfastness",
    ],
    keyDoctrines: ["Judgment", "Second Coming", "Perseverance", "Scriptural Authority"],
    keyThemes: ["Remembrance", "Corruption", "Promise", "Watchfulness"],
    majorFigures: ["Peter", "False teachers"],
    keyPassages: [
      "2 Peter 1:3–11",
      "2 Peter 1:16–21",
      "2 Peter 2",
      "2 Peter 3",
    ],
    canonicalImportance:
      "2 Peter is important for Christian eschatology, moral vigilance, and the apostolic understanding of prophecy and Scripture.",
    interpretiveNotes:
      "Its concern for memory and apostolic witness makes it a significant late-apostolic exhortation.",
    liturgicalUse:
      "It is used in teaching on judgment, growth in holiness, and the return of Christ.",
    relatedBooks: ["Jude", "1 Peter", "Revelation"],
  }),
  makeBook({
    title: "1 John",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-44",
    traditionalAuthor: "John",
    authorshipNotes:
      "Traditionally associated with the apostle John and closely tied in language and theology to the Fourth Gospel.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to the mature Johannine period and addresses doctrinal and moral crisis.",
    placeWritten: "Traditionally associated with Ephesus",
    setting:
      "1 John addresses a community troubled by false claims, doctrinal confusion, and failures in love.",
    audience: "The Church",
    purpose:
      "The letter seeks to give assurance of eternal life while defending true Christology, obedience, and brotherly love.",
    summary:
      "1 John stresses that true knowledge of God is inseparable from right belief about Christ, obedience to His commands, and love for the brethren.",
    historicalContext:
      "The letter reflects conflict with false teachers who disrupted the community and distorted the apostolic witness about Jesus.",
    structure: [
      "Light, obedience, and fellowship",
      "Truth and falsehood regarding Christ",
      "Love, assurance, and eternal life",
    ],
    keyDoctrines: ["Incarnation", "Assurance", "Love", "Holiness"],
    keyThemes: ["Light", "Truth", "Love", "Confidence"],
    majorFigures: ["John", "Christ", "Children of God"],
    keyPassages: [
      "1 John 1",
      "1 John 2",
      "1 John 3:1–3",
      "1 John 4:7–21",
      "1 John 5:11–13",
    ],
    canonicalImportance:
      "1 John is foundational for Christian assurance, love, Christology, and discernment of truth and error.",
    interpretiveNotes:
      "Its circular style, rich simplicity, and theological depth have made it a central devotional and doctrinal text.",
    liturgicalUse:
      "It is often used in Easter season, catechesis, and teaching on love, assurance, and holiness.",
    relatedBooks: ["John", "2 John", "3 John", "Revelation"],
  }),
  makeBook({
    title: "2 John",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-36",
    width: "w-14",
    traditionalAuthor: "John",
    authorshipNotes:
      "Traditionally associated with the elder John and closely aligned with the theology of 1 John.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to the mature Johannine setting and addresses concrete concerns about truth and hospitality.",
    placeWritten: "Traditionally associated with Ephesus",
    setting:
      "A brief pastoral letter warning against supporting false teachers while affirming truth and love.",
    audience: "The elect lady and her children / a local church",
    purpose:
      "The letter urges the Church to remain in truth and exercise discernment in its hospitality.",
    summary:
      "2 John joins truth, love, obedience, and discernment in a short but theologically rich pastoral warning.",
    historicalContext:
      "The early Church’s house-based life made hospitality important, but also made discernment necessary when false teachers circulated.",
    structure: [
      "Greeting in truth and love",
      "Warning against deceivers",
      "Closing hope of personal visit",
    ],
    keyDoctrines: ["Truth", "Discernment", "Love"],
    keyThemes: ["Obedience", "Hospitality", "Warning", "Faithfulness"],
    majorFigures: ["John", "The elect lady"],
    keyPassages: ["2 John 6–11"],
    canonicalImportance:
      "2 John contributes importantly to Christian discernment, especially where love must not be separated from truth.",
    interpretiveNotes:
      "Its brevity sharpens its force: charity without discernment can become complicity in falsehood.",
    liturgicalUse:
      "It is often used in teaching on truth, hospitality, and the boundaries of Christian fellowship.",
    relatedBooks: ["1 John", "3 John", "John"],
  }),
  makeBook({
    title: "3 John",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-36",
    width: "w-14",
    traditionalAuthor: "John",
    authorshipNotes:
      "Traditionally connected to the elder John, the letter is intensely personal while still illuminating wider ecclesial concerns.",
    dateWritten: "First century AD",
    datingNotes:
      "Like 2 John, it belongs to the mature Johannine context.",
    placeWritten: "Traditionally associated with Ephesus",
    setting:
      "The letter addresses hospitality, authority, mission, and conflict within local church life.",
    audience: "Gaius and the wider Church",
    purpose:
      "The letter commends faithfulness and hospitality while criticizing domineering behavior that harms the Church.",
    summary:
      "3 John is a short personal letter focused on truth, hospitality, faithful support of Christian workers, and proper conduct in the life of the Church.",
    historicalContext:
      "The letter reveals the relational and practical realities of early Christian networks and local authority struggles.",
    structure: [
      "Commendation of Gaius",
      "Warning regarding Diotrephes",
      "Praise of Demetrius and final greetings",
    ],
    keyDoctrines: ["Truth", "Hospitality", "Christian Fellowship"],
    keyThemes: ["Support", "Faithfulness", "Witness", "Humility"],
    majorFigures: ["John", "Gaius", "Diotrephes", "Demetrius"],
    keyPassages: ["3 John 5–12"],
    canonicalImportance:
      "3 John provides an important glimpse into the practical ethics and relational challenges of apostolic church life.",
    interpretiveNotes:
      "Its very personal nature should not obscure its broader implications for authority, hospitality, and mission.",
    liturgicalUse:
      "It is often used in reflection on Christian hospitality, service, and faithful support of ministry.",
    relatedBooks: ["2 John", "Acts", "Philippians"],
  }),
  makeBook({
    title: "Jude",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Epistles",
    shelf: 3,
    height: "h-38",
    width: "w-14",
    traditionalAuthor: "Jude",
    authorshipNotes:
      "Traditionally attributed to Jude, servant of Jesus Christ and brother of James.",
    dateWritten: "First century AD",
    datingNotes:
      "The letter belongs to the apostolic era and addresses a serious doctrinal and moral threat.",
    placeWritten: "Traditional setting uncertain",
    setting:
      "Jude responds to the intrusion of corrupt teachers whose behavior and doctrine endanger the Church.",
    audience: "Believers called to contend for the faith",
    purpose:
      "The letter warns against false teachers and urges the faithful to contend for the once-for-all delivered faith.",
    summary:
      "Jude is a brief but fierce warning against ungodly intruders, mixing strong judgment imagery with pastoral exhortation to perseverance.",
    historicalContext:
      "The letter reflects the early Church’s need to defend apostolic truth against internal corruption and moral rebellion.",
    structure: [
      "Call to contend for the faith",
      "Examples of judgment",
      "Description of false teachers",
      "Exhortation and doxology",
    ],
    keyDoctrines: ["Judgment", "Perseverance", "Apostolic Faith"],
    keyThemes: ["Contending", "Corruption", "Warning", "Mercy"],
    majorFigures: ["Jude", "False teachers", "Michael", "Enoch"],
    keyPassages: ["Jude 3–4", "Jude 5–16", "Jude 20–25"],
    canonicalImportance:
      "Jude is an important witness to the Church’s duty to guard the faith and remain holy amid internal threat.",
    interpretiveNotes:
      "Its use of Jewish traditional material and strong rhetoric make it especially vivid and memorable.",
    liturgicalUse:
      "It is often used in teaching on discernment, holiness, perseverance, and the defense of sound doctrine.",
    relatedBooks: ["2 Peter", "1 John", "Revelation"],
  }),

  // APOCALYPSE
  makeBook({
    title: "Revelation",
    protestant: true,
    catholic: true,
    orthodox: true,
    section: "Apocalypse",
    shelf: 3,
    height: "h-54",
    traditionalAuthor: "John",
    authorshipNotes:
      "Tradition attributes Revelation to John. Discussion continues concerning the exact identity of the seer in relation to the apostle John, but the book’s canonical authority is firmly established.",
    dateWritten: "First century AD",
    datingNotes:
      "Most readings place the book in the later first century during a period of imperial pressure and ecclesial testing.",
    placeWritten: "Patmos",
    setting:
      "Revelation is addressed to seven churches in Asia Minor and unfolds through apocalyptic visions of conflict, judgment, worship, and final victory.",
    audience: "The seven churches and the whole Church",
    purpose:
      "The book strengthens the Church to endure suffering and resist compromise by revealing the exalted reign of Christ and the certainty of final judgment and new creation.",
    summary:
      "Revelation unveils the risen Christ’s lordship, the conflict between kingdom and beast, final judgment, the defeat of evil, and the new heaven and new earth.",
    historicalContext:
      "Believers faced pressure from empire, idolatry, persecution, and compromise. Revelation interprets these struggles in light of heavenly worship and eschatological triumph.",
    structure: [
      "Vision of Christ and messages to the churches (Revelation 1–3)",
      "Heavenly throne, seals, trumpets, and conflict (Revelation 4–16)",
      "Fall of Babylon, final victory, judgment, and new creation (Revelation 17–22)",
    ],
    keyDoctrines: ["Second Coming", "Judgment", "Resurrection", "New Creation"],
    keyThemes: ["Victory", "Perseverance", "Worship", "Consummation"],
    majorFigures: ["John", "Christ", "The Lamb", "The churches"],
    keyPassages: [
      "Revelation 1",
      "Revelation 4–5",
      "Revelation 12",
      "Revelation 19",
      "Revelation 20",
      "Revelation 21–22",
    ],
    canonicalImportance:
      "Revelation is the climactic conclusion of the canon, drawing together themes of creation, kingdom, temple, priesthood, witness, judgment, and final redemption.",
    interpretiveNotes:
      "The book has generated many interpretive approaches, but all orthodox readings must preserve its central witness to the triumph of Christ and the call to faithful endurance.",
    liturgicalUse:
      "Revelation has deeply shaped Christian worship, doxology, funeral hope, martyr theology, and eschatological imagination.",
    relatedBooks: ["Daniel", "Ezekiel", "John", "Genesis"],
  }),

  // DEUTEROCANON / ORTHODOX BOOKS
  makeBook({
    title: "Tobit",
    protestant: false,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-48",
    traditionalAuthor:
      "Traditionally associated with Tobit / Tobiah narrative tradition",
    authorshipNotes:
      "The book is preserved through ancient Jewish tradition and survives in multiple textual forms, including Greek witnesses.",
    dateWritten: "Traditionally ancient; exact date uncertain",
    datingNotes:
      "Most modern discussions place the composition in the intertestamental period, though the story is set in the Assyrian exile.",
    placeWritten: "Associated with the Assyrian exile setting",
    setting:
      "Tobit unfolds among Israelites living in exile and focuses on family fidelity, prayer, and divine care.",
    audience: "The covenant people in dispersion",
    purpose:
      "The book encourages piety, charity, marriage faithfulness, and trust in God’s providence amid exile.",
    summary:
      "Tobit recounts a story of faithfulness, almsgiving, prayer, angelic help, healing, and divine providence among Israelites living in exile.",
    historicalContext:
      "The narrative reflects Jewish piety in dispersion and emphasizes covenant fidelity under foreign rule.",
    structure: [
      "Tobit’s suffering and prayer",
      "Tobiah’s journey with angelic guidance",
      "Marriage, healing, and restoration",
    ],
    keyDoctrines: ["Providence", "Prayer", "Almsgiving", "Angelology"],
    keyThemes: ["Faithfulness", "Mercy", "Family", "Exile"],
    majorFigures: ["Tobit", "Tobiah", "Sarah", "Raphael"],
    keyPassages: ["Tobit 3", "Tobit 6", "Tobit 8", "Tobit 12"],
    canonicalImportance:
      "Tobit has been cherished in Catholic and Orthodox tradition for its witness to providence, marriage, prayer, and righteous living in exile.",
    interpretiveNotes:
      "Its didactic and narrative features combine to create a richly devotional work rather than a straightforward political history.",
    liturgicalUse:
      "The book is often used in reflection on marriage, family life, angels, and works of mercy.",
    relatedBooks: ["Judith", "Sirach", "Tobit"],
  }),
  makeBook({
    title: "Judith",
    protestant: false,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-50",
    traditionalAuthor: "Traditional authorship uncertain",
    authorshipNotes:
      "The author is unknown, and the book uses a stylized narrative form that prioritizes theological themes over strict historical precision.",
    dateWritten: "Traditionally ancient; exact date uncertain",
    datingNotes:
      "The work is usually discussed in relation to the intertestamental period, though set in a dramatic narrative past.",
    placeWritten: "Jewish setting under foreign oppression",
    setting:
      "Judith depicts a covenant people threatened by foreign domination and rescued through the courage of a faithful woman.",
    audience: "The covenant people facing oppression",
    purpose:
      "The book teaches courage, chastity, prayer, and confidence that God can save His people through unexpected means.",
    summary:
      "Judith tells of a devout and courageous woman through whom God delivers His people from a powerful enemy. It is a dramatic book of piety, bravery, and divine vindication.",
    historicalContext:
      "The book reflects Jewish resistance identity and confidence in divine deliverance under foreign threat.",
    structure: [
      "Threat to Israel",
      "Judith’s preparation and prayer",
      "Defeat of Holofernes",
      "Victory and praise",
    ],
    keyDoctrines: ["Providence", "Deliverance", "Faithfulness"],
    keyThemes: ["Courage", "Piety", "Victory", "Divine Help"],
    majorFigures: ["Judith", "Holofernes"],
    keyPassages: ["Judith 8", "Judith 9", "Judith 13", "Judith 16"],
    canonicalImportance:
      "Judith has held a strong place in Catholic and Orthodox tradition as a witness to courage, chastity, and divine rescue.",
    interpretiveNotes:
      "The book is often read as theological narrative, with emphasis on faithfulness and divine reversal rather than modern historical exactness.",
    liturgicalUse:
      "Judith is frequently used in Marian and typological reflection as well as in teaching on courage and deliverance.",
    relatedBooks: ["Esther", "Tobit", "1 Maccabees"],
  }),
  makeBook({
    title: "Wisdom",
    protestant: false,
    catholic: true,
    orthodox: true,
    section: "Wisdom",
    shelf: 2,
    height: "h-45",
    traditionalAuthor: "Traditionally Solomon; historically later wisdom tradition",
    authorshipNotes:
      "Though attributed in voice to Solomon, the book is generally understood as a later wisdom composition from the Hellenistic period.",
    dateWritten: "Hellenistic Jewish period",
    datingNotes:
      "The book is commonly associated with the Greek-speaking Jewish world, especially Alexandria.",
    placeWritten: "Often associated with Alexandria",
    setting:
      "Wisdom addresses a world of philosophical competition, idolatry, persecution of the righteous, and reflection on immortality.",
    audience: "Jews in the Greek-speaking world",
    purpose:
      "The book encourages fidelity to divine wisdom and righteousness in the face of pagan culture and intellectual challenge.",
    summary:
      "Wisdom of Solomon exalts divine wisdom, righteousness, immortality, and God’s rule in history. It combines moral exhortation, philosophical depth, and redemptive reflection.",
    historicalContext:
      "The work reflects the encounter between Jewish faith and Hellenistic thought, offering a profoundly theistic account of wisdom and justice.",
    structure: [
      "Destiny of the righteous and wicked",
      "Praise of wisdom",
      "Wisdom in Israel’s history",
    ],
    keyDoctrines: ["Wisdom", "Immortality", "Righteousness"],
    keyThemes: ["Justice", "Wisdom", "Idolatry", "Deliverance"],
    majorFigures: ["Solomon as literary voice"],
    keyPassages: ["Wisdom 1", "Wisdom 2", "Wisdom 7", "Wisdom 9"],
    canonicalImportance:
      "Wisdom has been especially important in Catholic and Orthodox tradition for theology of righteousness, immortality, and divine wisdom.",
    interpretiveNotes:
      "Wisdom 2 has often been read christologically because of its striking portrait of the righteous sufferer opposed by the wicked.",
    liturgicalUse:
      "The book appears in liturgical contexts concerning martyrs, wisdom, righteousness, and eternal life.",
    relatedBooks: ["Proverbs", "John", "Wisdom"],
  }),
  makeBook({
    title: "Sirach",
    protestant: false,
    catholic: true,
    orthodox: true,
    section: "Wisdom",
    shelf: 2,
    height: "h-50",
    traditionalAuthor: "Jesus ben Sira",
    authorshipNotes:
      "Unlike many biblical books, Sirach preserves unusually strong traditional association with its author, Jesus ben Sira, through both Hebrew and Greek transmission.",
    dateWritten: "2nd century BC",
    datingNotes:
      "The work predates the New Testament and comes from a period of strong Jewish reflection under Hellenistic influence.",
    placeWritten: "Jerusalem",
    setting:
      "Sirach stands in the wisdom tradition and addresses everyday moral, familial, social, and religious life.",
    audience: "Israel / diaspora readers",
    purpose:
      "The book seeks to form virtuous, wise, God-fearing people rooted in the law and the fear of the Lord.",
    summary:
      "Sirach offers practical wisdom concerning virtue, law, speech, friendship, worship, and fear of the Lord. It is one of the richest moral wisdom books outside the Protestant canon.",
    historicalContext:
      "The book preserves Jewish wisdom and piety in a changing world and strongly links wisdom with the law of God.",
    structure: [
      "Instruction on virtue and conduct",
      "Praise of wisdom and the law",
      "Praise of the fathers",
    ],
    keyDoctrines: ["Wisdom", "Law", "Fear of the Lord"],
    keyThemes: ["Instruction", "Virtue", "Speech", "Honor"],
    majorFigures: ["Ben Sira"],
    keyPassages: ["Sirach 1", "Sirach 2", "Sirach 24", "Sirach 44–50"],
    canonicalImportance:
      "Sirach has long held a major place in Catholic and Orthodox formation for practical wisdom, moral teaching, and praise of Israel’s heritage.",
    interpretiveNotes:
      "Its close relationship between wisdom and Torah makes it especially valuable for understanding late Jewish piety.",
    liturgicalUse:
      "Sirach is frequently used in liturgical and devotional settings related to virtue, humility, friendship, and honoring the saints of old.",
    relatedBooks: ["Proverbs", "Wisdom", "James"],
  }),
  makeBook({
    title: "Baruch",
    protestant: false,
    catholic: true,
    orthodox: true,
    section: "Prophets",
    shelf: 2,
    height: "h-43",
    traditionalAuthor: "Traditionally Baruch, scribe of Jeremiah",
    authorshipNotes:
      "The book is traditionally associated with Baruch, though its literary formation is more complex and includes prayer, confession, and wisdom elements.",
    dateWritten: "Exilic / later Jewish setting",
    datingNotes:
      "The book is framed in exilic terms but is generally understood to have reached its literary form later.",
    placeWritten: "Babylon / diaspora literary setting",
    setting:
      "Baruch voices confession, sorrow, and hope in the aftermath of national judgment and scattering.",
    audience: "Exiled and scattered Jews",
    purpose:
      "The book calls the people to repentance and reminds them that wisdom and restoration come from returning to God.",
    summary:
      "Baruch contains confession, prayer, wisdom, and hope for restoration. It gathers themes of exile, repentance, law, and return.",
    historicalContext:
      "Baruch reflects the theological legacy of exile and the longing for covenant renewal and divine mercy.",
    structure: [
      "Confession and prayer",
      "Call to wisdom",
      "Hope for restoration",
    ],
    keyDoctrines: ["Repentance", "Wisdom", "Restoration"],
    keyThemes: ["Confession", "Exile", "Hope", "Return"],
    majorFigures: ["Baruch"],
    keyPassages: ["Baruch 1", "Baruch 3", "Baruch 4–5"],
    canonicalImportance:
      "Baruch is important in Catholic and Orthodox tradition for penitence, exile theology, and hope of restoration.",
    interpretiveNotes:
      "Its blend of prophetic, liturgical, and wisdom material gives the book a distinctive place among the deuterocanonical writings.",
    liturgicalUse:
      "Baruch appears in liturgical readings related to repentance, exile, hope, and Advent expectation.",
    relatedBooks: ["Jeremiah", "Lamentations", "Sirach"],
  }),
  makeBook({
    title: "1 Maccabees",
    protestant: false,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-49",
    traditionalAuthor: "Traditional authorship uncertain",
    authorshipNotes:
      "The author is unknown but writes with strong historical interest and sympathy for the Hasmonean struggle.",
    dateWritten: "2nd century BC",
    datingNotes:
      "The book was composed not long after the Maccabean revolt and preserves valuable historical memory from that period.",
    placeWritten: "Judea",
    setting:
      "1 Maccabees narrates the Jewish revolt against Seleucid oppression and the recovery of religious and political self-rule.",
    audience: "The Jewish people",
    purpose:
      "The book preserves the memory of zeal for the law, resistance to pagan oppression, and the purification of worship.",
    summary:
      "1 Maccabees narrates the Jewish revolt against Seleucid oppression and the rededication of the temple. It is one of the key historical bridges into the world of the New Testament.",
    historicalContext:
      "The book chronicles the crisis brought by Hellenistic persecution and the rise of the Hasmonean family as defenders of Jewish identity and worship.",
    structure: [
      "Rise of oppression",
      "Mattathias and Judas Maccabeus",
      "Temple rededication",
      "Political consolidation under later leaders",
    ],
    keyDoctrines: ["Providence", "Faithfulness", "Temple Zeal"],
    keyThemes: ["Resistance", "Covenant", "Purity", "Victory"],
    majorFigures: ["Mattathias", "Judas Maccabeus", "Jonathan", "Simon"],
    keyPassages: ["1 Maccabees 1", "1 Maccabees 2", "1 Maccabees 4", "1 Maccabees 14"],
    canonicalImportance:
      "1 Maccabees is historically invaluable for understanding the intertestamental period, Jewish resistance, and the origins of Hanukkah.",
    interpretiveNotes:
      "It reads more like national-religious history than like didactic fiction, and its historical value is especially important.",
    liturgicalUse:
      "The book is used in traditions that reflect on martyrdom, zeal, temple dedication, and covenant fidelity.",
    relatedBooks: ["2 Maccabees", "Daniel", "John"],
  }),
  makeBook({
    title: "2 Maccabees",
    protestant: false,
    catholic: true,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-49",
    traditionalAuthor: "Traditional epitomist of Jason of Cyrene",
    authorshipNotes:
      "The book presents itself as an epitome of a larger historical work and is more overtly theological than 1 Maccabees.",
    dateWritten: "2nd century BC",
    datingNotes:
      "It belongs to the same broad historical era as 1 Maccabees but reflects a different literary method and theological emphasis.",
    placeWritten: "Hellenistic Jewish context",
    setting:
      "2 Maccabees retells major portions of the Maccabean struggle with focus on martyrdom, temple, prayer, and divine justice.",
    audience: "Jews in dispersion and Judea",
    purpose:
      "The book strengthens faithfulness by emphasizing resurrection hope, martyr courage, prayer, and God’s vindication of the righteous.",
    summary:
      "2 Maccabees retells portions of the Maccabean struggle with emphasis on martyrdom, prayer, divine justice, and the hope of resurrection.",
    historicalContext:
      "The work reflects the religious and political crisis of persecution while giving special attention to theological meaning rather than only chronology.",
    structure: [
      "Temple crisis and persecution",
      "Martyrdoms and prayer",
      "Victories under Judas Maccabeus",
      "Purification and vindication",
    ],
    keyDoctrines: ["Martyrdom", "Resurrection", "Prayer", "Justice"],
    keyThemes: ["Persecution", "Faithfulness", "Hope", "Temple"],
    majorFigures: ["Judas Maccabeus", "Eleazar", "Mother and seven sons"],
    keyPassages: ["2 Maccabees 6", "2 Maccabees 7", "2 Maccabees 10", "2 Maccabees 12"],
    canonicalImportance:
      "2 Maccabees is especially important in Catholic and Orthodox tradition for its witness to resurrection hope, intercession, and faithful suffering.",
    interpretiveNotes:
      "Its theological emphasis differs significantly from 1 Maccabees and makes it especially influential in doctrinal discussion.",
    liturgicalUse:
      "It is often used in reflections on martyrdom, prayer for the dead, temple purification, and endurance under persecution.",
    relatedBooks: ["1 Maccabees", "Hebrews", "Revelation"],
  }),
  makeBook({
    title: "3 Maccabees",
    protestant: false,
    catholic: false,
    orthodox: true,
    section: "Historical",
    shelf: 1,
    height: "h-46",
    traditionalAuthor: "Traditional authorship uncertain",
    authorshipNotes:
      "The author is unknown, and despite its title the book is not directly about the Maccabean revolt but about Jewish persecution in Egypt.",
    dateWritten: "Ancient Jewish composition; exact date uncertain",
    datingNotes:
      "The work is generally associated with Hellenistic Jewish literary culture.",
    placeWritten: "Likely Egypt",
    setting:
      "The book tells of threatened destruction and divine deliverance of the Jewish people under a foreign ruler.",
    audience: "Jews under foreign rule",
    purpose:
      "The book encourages trust that God preserves His people even in severe persecution and public humiliation.",
    summary:
      "3 Maccabees narrates a deliverance of the Jewish people under persecution and emphasizes God’s preservation of His covenant people.",
    historicalContext:
      "The book reflects the anxieties and identity concerns of Jews living under Hellenistic imperial pressure.",
    structure: [
      "Royal hostility",
      "Threat of destruction",
      "Prayer and divine intervention",
      "Deliverance and celebration",
    ],
    keyDoctrines: ["Providence", "Deliverance", "Judgment"],
    keyThemes: ["Persecution", "Preservation", "Covenant Identity"],
    majorFigures: ["Ptolemy", "The Jewish people"],
    keyPassages: ["3 Maccabees 2", "3 Maccabees 5", "3 Maccabees 6–7"],
    canonicalImportance:
      "3 Maccabees holds particular value in Orthodox tradition as a witness to communal deliverance and covenant preservation.",
    interpretiveNotes:
      "Its dramatic, rhetorical narrative style is more theological and communal than political in focus.",
    liturgicalUse:
      "It is used in Orthodox contexts of remembrance, deliverance, and divine preservation.",
    relatedBooks: ["Esther", "Daniel", "2 Maccabees"],
  }),
];