/**
 * Photography: Unsplash (free licence), used as stand-ins for a real OUDÉ shoot.
 * Every id was viewed before use; bottles carrying another house's name were left out (checked zoomed in).
 */
export type Img = { id: string; alt: string; focus?: string };
const i = (id: string, alt: string, focus?: string): Img => ({ id, alt, focus });

export const bottle = {
  droplets: i("1733660227168-444e3c751a1e", "Square amber perfume bottle covered in water droplets in warm light"),
  satin: i("1733660227163-01bc46e0d7d7", "Round golden perfume bottle resting on cream satin"),
  noir: i("1638295916768-459f6cf440bc", "Amber perfume bottle with a black cap and its reflection", "50% 55%"),
  smoke: i("1716857591457-7d7fa45199c6", "Tall amber perfume bottle on a reflective table with drifting smoke", "50% 65%"),
  ember: i("1617661338085-d1ec6a89a6d8", "Slim red perfume flacon against a glowing ember gradient"),
  citrine: i("1720423514789-15a33e59fc81", "Clear square perfume bottle with a silver cap in studio light"),
  mirror: i("1693960794723-09c5e02264e3", "Dark cylindrical flacon with a ringed metal cap in window light", "50% 60%"),
  foliage: i("1608721279136-cd41b752fa41", "Deep blue flacon against iridescent light", "50% 65%"),
  dusk: i("1726758004519-7ccecda8b076", "Dark amber decanter with a glass stopper in low light"),
  trio: i("1622618991746-fe6004db3a47", "Perfume bottle and two small flacons throwing golden shadows"),
  attar: i("1780811070739-faa3b575b669", "Small gilded attar bottle with a crown stopper in low light", "55% 70%"),
  clear: i("1594125311687-3b1b3eafa9f4", "Minimal clear perfume bottles with black caps on a stone table"),
  autumn: i("1647943746199-859ec463a24e", "Two amber glass bottles on a reflective table"),
  atelier: i("1709660628819-c8f1cb5d818b", "Perfume bottle filled with deep amber liquid in a workshop"),
} as const;

export const scene = {
  pour: i("1709666414115-47ecd5143293", "Fragrance being poured into a glass bottle"),
  filling: i("1709662369957-0cbf9f8452fc", "A pipette filling a clear perfume bottle in warm light"),
  hand: i("1709662217618-83586dc9b777", "A gloved hand measuring oil into a perfume bottle"),
  rows: i("1709660274775-75c47120ec0c", "Rows of filled fragrance bottles waiting in the workshop"),
  apothecary: i("1574670700790-fa314ab37787", "Amber apothecary bottle with a blank label"),
  man: i("1503354531728-dedfa6cb4e8d", "Portrait of a man half hidden in deep shadow", "50% 35%"),
  woman: i("1598883778334-2ce69fc2ea14", "Profile of a woman holding a fragrance up to warm window light", "50% 35%"),
} as const;

export const noteImg = {
  oud: i("1782192496614-d2e98e5f96e0", "Golden resin on dark tree bark"),
  amber: i("1686043626878-9e391a70632d", "Glowing pieces of amber"),
  saffron: i("1656568866961-03e9dcc0fbc6", "Deep red saffron threads"),
  rose: i("1585768750637-ada36319a484", "Crimson rose petals"),
  vanilla: i("1682482198446-4cbf92f85a4b", "A tied bundle of vanilla pods"),
  sandalwood: i("1702001145743-094b0b7ead51", "Cut cross-section of pale fragrant wood"),
  musk: i("1619043518800-7f14be467dca", "Soft folds of ivory silk"),
  citrus: i("1693362228758-8e600ad88fb3", "Halved oranges on a black surface"),
} as const;

export const src = (id: string, w: number, extra = "") => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75${extra}`;
