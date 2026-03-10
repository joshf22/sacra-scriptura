export type EraMapData = {
  places?: string[];
  routes?: string[];
  regions?: string[];
};

export const eraMapData: Record<string, EraMapData> = {
  "primeval-patriarchal": {
    places: ["ur", "haran", "bethel", "hebron", "egypt", "ararat"],
    routes: ["abraham-migration"],
    regions: ["mesopotamia", "canaan", "egypt", "ararat"],
  },
  "exodus-conquest": {
    places: ["memphis", "sinai", "kadesh-barnea", "jericho"],
    routes: ["exodus-route"],
    regions: ["egypt", "sinai", "wilderness", "canaan", "moab"],
  },
  "judges-monarchy": {
    places: ["shechem", "samaria", "jerusalem", "bethlehem", "hebron"],
    regions: ["israel", "judah", "philistia", "canaan"],
  },
  "exile-restoration": {
    places: ["babylon", "susa", "jerusalem"],
    routes: ["return-from-exile"],
    regions: ["babylon", "persia", "judah"],
  },
  intertestamental: {
    places: ["jerusalem", "alexandria"],
    regions: ["judea", "alexandria", "seleucid"],
  },
  gospels: {
    places: ["nazareth", "capernaum", "bethlehem", "jerusalem", "samaria"],
    regions: ["galilee", "judea", "samaria"],
  },
  apostolic: {
    places: [
      "jerusalem",
      "antioch",
      "ephesus",
      "corinth",
      "rome",
      "patmos",
      "philippi",
      "thessalonica",
    ],
    routes: ["paul-journey-1", "paul-journey-2", "paul-journey-3", "paul-to-rome"],
    regions: ["judea", "asia-minor", "greece", "italy"],
  },
};