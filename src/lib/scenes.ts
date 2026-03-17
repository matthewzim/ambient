export type Environment = "train" | "plane" | "cafe";

export interface Route {
  id: string;
  name: string;
  video: string;
}

export interface Scene {
  id: Environment;
  label: string;
  icon: string;
  audio: string;
  frame: string;
  routes: Route[];
}

export const scenes: Scene[] = [
  {
    id: "train",
    label: "Train",
    icon: "🚂",
    audio: "/audio/train.mp3",
    frame: "train",
    routes: [
      {
        id: "swiss-alps",
        name: "Swiss Alps",
        video: "/videos/train-swiss-alps.mp4",
      },
      {
        id: "tokyo-kyoto",
        name: "Tokyo → Kyoto",
        video: "/videos/train-tokyo-kyoto.mp4",
      },
    ],
  },
  {
    id: "plane",
    label: "Plane",
    icon: "✈️",
    audio: "/audio/plane.mp3",
    frame: "plane",
    routes: [
      {
        id: "cloud-cruise",
        name: "Cloud Cruise",
        video: "/videos/plane-cloud-cruise.mp4",
      },
      {
        id: "sunset-flight",
        name: "Sunset Flight",
        video: "/videos/plane-sunset-flight.mp4",
      },
    ],
  },
  {
    id: "cafe",
    label: "Cafe",
    icon: "☕",
    audio: "/audio/cafe.mp3",
    frame: "cafe",
    routes: [
      {
        id: "paris-street",
        name: "Paris Street",
        video: "/videos/cafe-paris-street.mp4",
      },
      {
        id: "tokyo-cafe",
        name: "Tokyo Cafe",
        video: "/videos/cafe-tokyo-cafe.mp4",
      },
    ],
  },
];

export function getScene(env: Environment): Scene {
  return scenes.find((s) => s.id === env)!;
}
