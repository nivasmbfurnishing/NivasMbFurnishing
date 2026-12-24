import { collections } from "./collections";

type Film = {
  id: string;
  original: string;
  title: string;
  seconds: number;
  edit: string;
  description: string;
  collection?: string;
  tone?: string;
};

// IDs match the filenames of both the silent encode and its original poster.
const films: Film[] = [
  {
    original: "/reels/AQOZS1IU8SKeiUpckk2E82aiNsOPG8WcFawC1AF7I0habk_FsxTAHOlWc1ocw7qMpEDFjj9RI1jZnb_ijDmmkRMIOWn9lBHvZKQfP9U.mp4",
    id: "floral", title: "Florals for the bedroom", seconds: 40, edit: "The bedroom edit",
    description: "A closer look at the flowers, leaves and fine borders on our printed bed linen.",
    collection: "bedding", tone: "#f4ebe3",
  },
  {
    original: "/reels/AQP_G2N-wimHl7Sq9EZJ6BOKVw9WD7taCe5KO6Bgx71ZFgM0x33rvqYkPlHsAegPmvN5dN0Mf78-wnGtHb00BpOKvvAIJlbr7aXBC-Q.mp4",
    id: "vases", title: "Sculptural vases", seconds: 7, edit: "The décor edit",
    description: "See how a single stem changes the silhouette of a sculptural vase.",
    collection: "decor", tone: "#eff0e4",
  },
  {
    original: "/reels/AQN7pL574mbpY0cUuTlqTGZXnAPAPry79Yq3v4VZIAZHNQwN7xmn0hp9Mrl9PEtoUnJmAo1sY7ttJCIKtfJYkS1U7MhI8kxDfMa9Tfs.mp4",
    id: "table", title: "A table for two", seconds: 29, edit: "At the table",
    description: "From the dining table to the space beside the bed, small textiles frame everyday objects.",
  },
  {
    original: "/reels/AQObtNnUHL_FZ0UXGGLLNqa3xnYnQy0PuKrXFFdn-bxDk15oPWNoGho8jGqkTtsp9v2i9-5vTz8Ul16OQ4xdqnHahg6gRwLOeOPM7Dw.mp4",
    id: "tour", title: "Around the showroom", seconds: 53, edit: "In Bistupur",
    description: "Step inside our Bistupur store for a walk through the displays.",
  },
  {
    original: "/reels/AQOB7YPS5QKAwbMCjMA5_L0YJtIxh-DUhB05GsTueJvxjywI6PFp7K5cbVVhGHdDBHflq4SIAOpEFLAq1IHB8wVPmBExlZ7UO0Zjeqw.mp4",
    id: "mattresses", title: "Finding your mattress", seconds: 28, edit: "The bedroom edit",
    description: "Join us on the showroom floor to explore the mattress range at NIVAS.",
    collection: "mattresses",
  },
  {
    original: "/reels/AQMzH2qWP02TCk2pceH03D5WES0AtNSGdncLyiJ0Upl4DYRG6uYHhR59Wmx7x9MCDz7smjyT05iVUz3poIPpMyymOzOP9d_4RV1DIWk.mp4",
    id: "patterns", title: "Patterns up close", seconds: 39, edit: "A study in texture",
    description: "Watch the light pick out patterns and textures as the fabric moves.",
    tone: "#f1ebe4",
  },
  {
    original: "/reels/AQMunSHxf4e1iUpymp9spOIPMgUAE95CwXOaFAYvjvZgOyX50Rp89zPSTKwPTkYBscNSJXY7bToaKfR4UqVqTGhVyZdtMQOGfWmCMBo.mp4",
    id: "favourites", title: "A customer’s favourites", seconds: 43, edit: "In their words",
    description: "A customer shares the pieces that caught her eye in the showroom.",
  },
  {
    original: "/reels/AQOnL0wkMWTLe-5PiSVGkeR8eijI4Lig1CUeFXGtrU7ZuW5IlivPY6wk-g8FTlNFHTRtsii06jQBSZW9ul4PHI0llmUWD0Fzh0un0_c.mp4",
    id: "runners", title: "Table runners", seconds: 13, edit: "At the table",
    description: "Compare the edge details and patterns on runners laid out across the table.",
  },
  {
    original: "/reels/AQNpyFHtDgdmpGUOfRZWimjWcXsa6oy25NpXBYP1lWJVKxCVQcaou1B15yUWDA5if18v94iHU35y-Fz68eseFlpXcJt4D_C6wIo1ctQ.mp4",
    id: "festive", title: "The festive edit", seconds: 29, edit: "The décor edit",
    description: "A tour of the figurines and decorative pieces in our festive display.",
    collection: "decor", tone: "#f6eddb",
  },
  {
    original: "/reels/AQP1LmokxlSRlnQVaNueFLfgU4EiwLzguEdEZLBFWU-2ROeqG1jAIG5zQQGcT2AngokTpJUSuNF0xLq9tP-z6lUeQCmsa3FEhu8M71s.mp4",
    id: "bistupur", title: "Finding us in Bistupur", seconds: 26, edit: "Visit NIVAS",
    description: "Find the entrance to NIVAS at 199, Bistupur Market, Jamshedpur.",
  },
  {
    original: "/reels/AQOkfN4ZmIxssumKbg6E0ezPtpwMc0KjjJXGENLtjACxmv0E2j5yRsC7ZBzBaCsile9__covziVZue5y8O2XLgAA6tiGLWuxOgzA5kU.mp4",
    id: "conversation", title: "In conversation", seconds: 32, edit: "In their words",
    description: "A customer shares her experience choosing bedding in the showroom.",
    collection: "bedding",
  },
  {
    original: "/reels/AQPtqEznWBHVLHTJpwEVtftsENlR0DSZHVrMCjP5FOXEFmahGIL3k4RtE2_hoeILnnf22a0Vav3WiXSpN0GqIXlZHF03sUxjsupcbnY.mp4",
    id: "detail", title: "A closer look", seconds: 11, edit: "The bedroom edit",
    description: "A hands-on look at the print and finish of patterned bed linen.",
    collection: "bedding", tone: "#f4ebe3",
  },
  {
    original: "/reels/AQN58g4goVmzhzXvWxQfEq1It-06rapZNQbi8rQoIlg5IGsEiPlZAqxwkb7nVg3MVooiEUwX1Pn7-pfJdSto1BQMITY0sA9CF8AxaxI.mp4",
    id: "blankets", title: "Warm layers", seconds: 45, edit: "The bedroom edit",
    description: "Soft blankets in rich colours, unfolded to show their texture and drape.",
    collection: "bedding",
  },
  {
    original: "/reels/AQOAmDQ2UaQXn7IWxF95m-42EvEBmYRY3faWOhO-KZjWt3T2VHmKCGq32Og9SRwR46jUmKylfMF8MN_w77KmZvH7v8qoaXFUUVSSOIQ.mp4",
    id: "shopping", title: "A day at NIVAS", seconds: 18, edit: "In Bistupur",
    description: "Follow a visit to the store, from browsing curtains to choosing gifts.",
  },
  {
    original: "/reels/AQPNwAsvmsF8BhFiL6rrX2lTmASCJo-X3YH1pfWCwes0TemJjiYw03hNN4bjnaKxIrcDlXTLQNjYREg7P_a7frlun7GTYOoh2nw_ASc.mp4",
    id: "porcelain", title: "Blue & white", seconds: 15, edit: "At the table",
    description: "Look closely at the painted patterns on blue and white crockery.",
    collection: "tableware", tone: "#f6efdf",
  },
];

export const reels = films.map(film => {
  const collection = collections.find(item => item.id === film.collection);
  return {
    ...film,
    src: "/reels/preview/" + film.id + ".mp4",
    poster: "/reels/posters/" + film.id + ".webp",
    href: collection?.href ?? "/#showroom",
    action: collection ? "Explore " + collection.label : "Visit the showroom",
  };
});
