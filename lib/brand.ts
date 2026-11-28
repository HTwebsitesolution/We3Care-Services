export type BrandId =
  | "human-connection"
  | "everyday-independence"
  | "independent-living"
  | "companionship"
  | "planning-together";

type BrandImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

const base = "/images/brand";

function picture(
  id: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
): BrandImage {
  return {
    src: `${base}/${id}.webp`,
    srcSet: `${base}/${id}-720.webp 720w, ${base}/${id}-1100.webp 1100w, ${base}/${id}.webp ${width}w`,
    width,
    height,
    alt,
    caption,
  };
}

const illustrated =
  "Illustration, not a We3Care client, colleague or home. The uniform is drawn for this scene. It is not evidence of current staff.";

const plain =
  "Illustration, not a We3Care client, colleague or home.";

export const brand: Record<BrandId, BrandImage> = {
  "human-connection": picture(
    "human-connection",
    1448,
    1086,
    "An older woman and a younger woman sit on a sofa, smiling, each holding a cup of tea.",
    plain,
  ),
  "everyday-independence": picture(
    "everyday-independence",
    1448,
    1086,
    "An older man slices strawberries at a kitchen counter while a woman in a green polo stands beside him.",
    illustrated,
  ),
  "independent-living": picture(
    "independent-living",
    1536,
    1024,
    "A woman using a wheelchair plants lavender in a raised bed, with another woman beside her in a garden.",
    plain,
  ),
  companionship: picture(
    "companionship",
    1448,
    1086,
    "An older man moves a chess piece while a man in a green polo watches and smiles.",
    illustrated,
  ),
  "planning-together": picture(
    "planning-together",
    1448,
    1086,
    "Three adults sit at a wooden table, talking over a tablet and a notebook.",
    illustrated,
  ),
};
