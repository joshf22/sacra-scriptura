export type MapRoute = {
  id: string;
  label: string;
  points: [number, number][];
};

export const mapRoutes: MapRoute[] = [
  {
    id: "abraham-migration",
    label: "Abraham's Migration",
    points: [
      [30.9625, 46.1031], // Ur
      [36.867, 39.031],   // Haran
      [31.9419, 35.2225], // Bethel
      [31.5326, 35.0998], // Hebron
      [31.2001, 29.9187], // Alexandria / Egypt region
    ],
  },
  {
    id: "exodus-route",
    label: "Exodus Route",
    points: [
      [29.8711, 31.2056], // Memphis / Egypt
      [28.5394, 33.975],  // Sinai
      [30.6, 34.4],       // Kadesh-Barnea
      [31.8667, 35.45],   // Jericho
    ],
  },
  {
    id: "return-from-exile",
    label: "Return from Exile",
    points: [
      [32.542, 44.42],    // Babylon
      [36.867, 39.031],   // Haran direction
      [31.7683, 35.2137], // Jerusalem
    ],
  },
  {
    id: "jonah-route",
    label: "Jonah Direction",
    points: [
      [32.05, 34.75],     // Joppa
      [36.3596, 43.152],  // Nineveh
    ],
  },
  {
    id: "paul-journey-1",
    label: "Paul's First Journey",
    points: [
      [31.7683, 35.2137], // Jerusalem
      [36.2021, 36.1606], // Antioch
      [36.9167, 34.895],  // Tarsus area
      [37.8746, 32.4932], // Iconium
      [37.5833, 32.4833], // Lystra
      [37.3667, 33.2167], // Derbe
      [36.2021, 36.1606], // Antioch
    ],
  },
  {
    id: "paul-journey-2",
    label: "Paul's Second Journey",
    points: [
      [36.2021, 36.1606], // Antioch
      [37.8746, 32.4932], // Iconium
      [41.0136, 24.2866], // Philippi
      [40.6401, 22.9444], // Thessalonica
      [37.9838, 23.7275], // Athens
      [37.9381, 22.9325], // Corinth
      [37.939, 27.341],   // Ephesus
      [36.2021, 36.1606], // Antioch
    ],
  },
  {
    id: "paul-journey-3",
    label: "Paul's Third Journey",
    points: [
      [36.2021, 36.1606], // Antioch
      [37.939, 27.341],   // Ephesus
      [40.6401, 22.9444], // Thessalonica
      [37.9381, 22.9325], // Corinth
      [31.7683, 35.2137], // Jerusalem
    ],
  },
  {
    id: "paul-to-rome",
    label: "Paul to Rome",
    points: [
      [31.7683, 35.2137], // Jerusalem
      [35.9375, 14.3754], // Malta
      [41.9028, 12.4964], // Rome
    ],
  },
  {
    id: "john-exile",
    label: "John to Patmos",
    points: [
      [37.939, 27.341],   // Ephesus
      [37.3083, 26.5475], // Patmos
    ],
  },
];