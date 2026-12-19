// All pixel art, drawn as text. One character is one pixel; "." is see-through.
// Fixed colours are in INK below. S/s H/h F/f T/t X/x are filled in per sprite
// (skin, hair, outfit, team colour, relic rarity) so one drawing serves many looks.
export const INK = {
  K: "#1a1423", W: "#f7f3e3", w: "#c9cbd3", g: "#8b8fa0", d: "#4a4e5e",
  R: "#e5484d", r: "#9c2a35", B: "#3e8ef7", b: "#2456a8", G: "#3fbf6a", e: "#257a45",
  Y: "#f2b632", y: "#c47a1e", O: "#f08a3c", P: "#9b5de5", p: "#5b3a9c", C: "#4fd6e0",
  N: "#8a5a3c", n: "#5a3a28", M: "#e86aa6",
};
export const SKIN = [["#f6d3b3", "#d9a98a"], ["#e8b48c", "#c48a64"], ["#c68e5f", "#9c6a42"], ["#8d5a3b", "#6a4029"], ["#5c3a26", "#402618"]];
export const UNDEAD = ["#9cc26a", "#6a9148"];
export const HAIR = [["#2b2230", "#15101a"], ["#6b4226", "#4a2c18"], ["#e6c15a", "#b8923a"], ["#c0492f", "#8a2f1f"], ["#e8e6df", "#b4b2ac"], ["#3aa6b9", "#27788a"]];
export const FIT = [["#5b6078", "#3d4156"], ["#4a7a4a", "#335633"], ["#8a3a4a", "#602733"], ["#c2a56b", "#94793f"], ["#34467a", "#232f56"], ["#6b4a8a", "#4a3263"]];
export const RARITY_INK = [["#b08d57", "#7d6038"], ["#c9cbd3", "#8b8fa0"], ["#f2b632", "#c47a1e"], ["#b77dff", "#7a45c9"], ["#ff6ad5", "#c43a9c"]];

export const BODY = [
  "...KKFFFFFFKK...",
  "..KFFFTTTTFFFK..",
  "..KSKFFFFFFKSK..",
  "..KKKFffffFKKK..",
  "....KFFKKFFK....",
  "....KFFKKFFK....",
  "....KNNKKNNK....",
  "....KKKKKKKK....",
];
// Five heads: short, long, spiky, cropped, top-knot. Eight rows each.
export const HEADS = [
  ["................", ".....KKKKKK.....", "....KHHHHHHK....", "...KHHHHHHHHK...", "...KHSSSSSSHK...", "...KSSKSSKSSK...", "...KSSSSSSSSK...", "....KSSssSSK...."],
  ["................", ".....KKKKKK.....", "....KHHHHHHK....", "...KHHHHHHHHK...", "...KHHSSSSHHK...", "...KHSKSSKSHK...", "...KHSSSSSSHK...", "...KHKSssSKHK..."],
  ["....K..KK..K....", "...KHKKHHKKHK...", "...KHHHHHHHHK...", "...KHHHHHHHHK...", "...KHSHSSHSHK...", "...KSSKSSKSSK...", "...KSSSSSSSSK...", "....KSSssSSK...."],
  ["................", ".....KKKKKK.....", "....KhhhhhhK....", "...KhSSSSSShK...", "...KSSSSSSSSK...", "...KSSKSSKSSK...", "...KSSSSSSSSK...", "....KSSssSSK...."],
  ["......KKKK......", ".....KHHHHK.....", "....KKHHHHKK....", "...KHHHHHHHHK...", "...KHSSSSSSHK...", "...KSSKSSKSSK...", "...KSSSSSSSSK...", "....KSSssSSK...."],
];
// What each class wears, laid over the finished figure. Sixteen rows; "." keeps what is below.
export const GEAR = {
  guard: [".......RR.......", ".....KKRRKK.....", "....KwwwwwwK....", "...KwwwggwwwK...", "...Kg......gK...", "................", "................", "................", "................", ".KKK............", "KTTTK...........", "KTWTK...........", ".KTK............", "..K.............", "................", "................"],
  scout: ["..........KY....", ".....KKKKKYK....", "....KeeeeeeK....", "...KeeeeeeeeK...", "................", "................", "................", "................", "................", "................", "................", "................", "................", "................", "................", "................"],
  shadow: ["................", ".....KKKKKK.....", "....KddddddK....", "...KddddddddK...", "...Kd......dK...", "................", "...KddddddddK...", "....KddddddK....", "................", "................", "................", "................", "................", "................", "................", "................"],
  tinker: ["................", "................", "................", "................", "...KKCCKKCCKK...", "................", "................", "................", "................", "................", "............KwK.", "............KwK.", ".............K..", "................", "................", "................"],
  striker: [".......KK.......", "......KPPK......", ".....KPPPPK.....", "..KKKPPYYPPKKK..", "..KPPPPPPPPPPK..", "................", "................", "................", "................", "................", "................", "................", "................", "................", "................", "................"],
};

export const SPRITES = {
  flag: ["................", "...KK...........", "...KNKKKKKK.....", "...KNTTTTTTKK...", "...KNTTTTTTTTK..", "...KNTTWWTTTTK..", "...KNTTTTTTTK...", "...KNttttttKK...", "...KNKKKKKK.....", "...KNK..........", "...KNK..........", "...KNK..........", "...KNK..........", "..KKNKK.........", "..KwwwK.........", "..KKKKK........."],
  flag2: ["................", "...KK...........", "...KNKKKKK......", "...KNTTTTTKKK...", "...KNTTTTTTTTK..", "...KNTTWWTTTK...", "...KNTTTTTTTTK..", "...KNtttttttK...", "...KNKKKKKKK....", "...KNK..........", "...KNK..........", "...KNK..........", "...KNK..........", "..KKNKK.........", "..KwwwK.........", "..KKKKK........."],
  base: ["................", "...KK.KKKK.KK...", "...KwKKwwKKwK...", "...KwwwwwwwwK...", "...KKKKKKKKKK...", "....KwwwwwwK....", "....KwgwwgwK....", "....KwwwwwwK....", "....KwwTTwwK....", "....KwwTTwwK....", "....KwwwwwwK....", "....KwwKKwwK....", "....KwKnnKwK....", "....KwKnnKwK....", "...KKKKKKKKKK...", "................"],
  jail: ["................", "...KKKKKKKKK....", "..KgggggggggK...", "..KKKKKKKKKKK...", "..KgdgdgdgdgK...", "..KgdgdgdgdgK...", "..KgdgdgdgdgK...", "..KgdgdgdgdgK...", "..KgdgdgdgdgK...", "..KgdgdgdgdgK...", "..KgdgdgdgdgK...", "..KgdgdgdgdgK...", "..KKKKKKKKKKK...", "..KgggggggggK...", "..KKKKKKKKKKK...", "................"],
  shrine: ["................", "......KKKK......", ".....KggggK.....", "....KggggggK....", "....KggCCggK....", "....KgCggCgK....", "....KgCggCgK....", "....KggCCggK....", "....KggggggK....", "....KggCCggK....", "....KggggggK....", "....KgdggdgK....", "...KKggggggKK...", "..KeeKKKKKKeeK..", "..KeeeeeeeeeeK..", "...KKKKKKKKKK..."],
  shrine_done: ["................", "......KKKK......", ".....KggggK.....", "....KggggggK....", "....KggYYggK....", "....KgYggYgK....", "....KgYggYgK....", "....KggYYggK....", "....KggggggK....", "....KggYYggK....", "....KggggggK....", "....KgdggdgK....", "...KKggggggKK...", "..KeeKKKKKKeeK..", "..KeeeeeeeeeeK..", "...KKKKKKKKKK..."],
  bomb: ["........Y...", ".......O....", "......NN....", "...KKKKKK...", "..KddddddK..", ".KdWWdddddK.", ".KdWddddddK.", ".KddddddddK.", ".KddddddddK.", "..KddddddK..", "...KKKKKK...", "............"],
  wire: ["............", "...KKKKKK...", "..KwwwwwwK..", ".KwwKKKKwwK.", ".KwK....KwK.", ".KwK....KwK.", ".KwK....KwK.", ".KwwKKKKwwK.", "..KwwwwwwKK.", "...KKKKKKwK.", ".........KwK", "..........KK"],
  cutters: [".K........K.", "KwK......KwK", ".KwK....KwK.", "..KwK..KwK..", "...KwKKwK...", "....KwwK....", "....KwwK....", "...KRKKRK...", "..KRK..KRK..", ".KRK....KRK.", ".KRK....KRK.", "..K......K.."],
  medkit: ["............", "....KKKK....", "...KK..KK...", ".KKKKKKKKKK.", ".KWWWWWWWWK.", ".KWWWRRWWWK.", ".KWWRRRRWWK.", ".KWWRRRRWWK.", ".KWWWRRWWWK.", ".KWWWWWWWWK.", ".KKKKKKKKKK.", "............"],
  shield: ["............", ".KKKKKKKKKK.", ".KBBBBbbbbK.", ".KBWBBbbbbK.", ".KBBBBbbbbK.", ".KBBBBbbbbK.", ".KBBBBbbbbK.", "..KBBBbbbK..", "..KBBBbbbK..", "...KBBbbK...", "....KBbK....", ".....KK....."],
  cloak: ["....KKKK....", "...KppppK...", "..KppKKppK..", "..KpKddKpK..", "..KpKddKpK..", ".KpppKKpppK.", ".KppppppppK.", "KppppppppppK", "KppppppppppK", "KpppKppKpppK", "KppK.KK.KppK", ".KK......KK."],
  radar: ["............", "....KKKK....", "..KKCCCCKK..", ".KCCWWCCCCK.", ".KCWWCCCCCK.", ".KCCCCCCCCK.", ".KCCCCCCCCK.", "..KKCCCCKK..", "....KKKK....", "...KNNNNK...", "..KNNNNNNK..", "..KKKKKKKK.."],
  decoy: [".....K......", "....KCK.....", "....KCCK....", "...KCCCK....", "..KCCWCCK...", "..KCWWWCK...", ".KCCWWWCCK..", ".KCCWWWCCK..", ".KCCCWCCCK..", "..KCCCCCK...", "...KKKKK....", "............"],
  antidote: ["....KKKK....", "....KNNK....", ".....KK.....", "....KwwK....", "....KwwK....", "...KwwwwK...", "..KGGGGGGK..", ".KGGWGGGGGK.", ".KGGGGGGGGK.", ".KGGGGGGGGK.", "..KGGGGGGK..", "...KKKKKK..."],
  crate: ["............", ".KKKKKKKKKK.", ".KNNNNNNNNK.", ".KNnNNNNnNK.", ".KNNnNNnNNK.", ".KNNNnnNNNK.", ".KNNNnnNNNK.", ".KNNnNNnNNK.", ".KNnNNNNnNK.", ".KNNNNNNNNK.", ".KKKKKKKKKK.", "............"],
  cache: ["............", "............", "..KKKKKKKK..", ".KYYYYYYYYK.", ".KYyyyyyyYK.", ".KKKKWWKKKK.", ".KNNKWWKNNK.", ".KNNNKKNNNK.", ".KNNNNNNNNK.", ".KKKKKKKKKK.", "............", "............"],
  heart: [".KK..KK.", "KRRKKRRK", "KRWRRRRK", "KRRRRRRK", ".KRRRRK.", "..KRRK..", "...KK...", "........"],
  // Relics. X and x take the colour of their rarity.
  coin: ["............", "...KKKKKK...", "..KXXXXXXK..", ".KXXWXXXXxK.", ".KXWXXKXXxK.", ".KXXXKKXXxK.", ".KXXXXKXXxK.", ".KXXXXKXXxK.", ".KXXXKKKXxK.", "..KXxxxxxK..", "...KKKKKK...", "............"],
  key: ["............", "..KKKK......", ".KXXXXK.....", ".KXKKXK.....", ".KXKKXK.....", ".KXXXXK.....", "..KKXKKKKKK.", "...KXXXXXXK.", "....KKKXKXK.", "......KXKXK.", "......KKKKK.", "............"],
  ring: ["....KKKK....", "...KCCCCK...", "...KCWCCK...", "..KKKKKKKK..", ".KXXXXXXXXK.", ".KXXKKKKXXK.", ".KXK....KXK.", ".KXK....KXK.", ".KXXKKKKXxK.", ".KXXXXXXxxK.", "..KKKKKKKK..", "............"],
  gem: ["............", "..KKKKKKKK..", ".KXWWXXXXxK.", "KXWXXXXXXxxK", "KXXXXXXXXxxK", ".KXXXXXXxxK.", "..KXXXXxxK..", "...KXXxxK...", "....KXxK....", ".....KK.....", "............", "............"],
  scroll: ["............", ".KKKKKKKKK..", "KWWWWWWWWWK.", "KWKKKKKKKWK.", ".KWWWWWWWK..", ".KWXXXXXWK..", ".KWWWWWWWK..", ".KWXXXXWWK..", ".KWWWWWWWK..", "KWKKKKKKKWK.", "KWWWWWWWWWK.", ".KKKKKKKKK.."],
  skull: ["............", "...KKKKKK...", "..KWWWWWWK..", ".KWWWWWWWWK.", ".KWKKWWKKWK.", ".KWKXWWXKWK.", ".KWWWKKWWWK.", "..KWWWWWWK..", "..KWKWWKWK..", "...KKKKKK...", "............", "............"],
  idol: ["....KKKK....", "...KXXXXK...", "...KXKKXK...", "...KXXXXK...", "..KKKXXKKK..", ".KXXXXXXXXK.", ".KXKXXXXKXK.", ".KKKXXXXKKK.", "...KXXXXK...", "...KXxxXK...", "..KXXxxXXK..", "..KKKKKKKK.."],
  feather: [".........KK.", ".......KKXK.", "......KXXXK.", ".....KXXWXK.", "....KXXWXK..", "...KXXWXXK..", "..KXXWXXK...", "..KXWXXK....", ".KXWXKK.....", ".KWKK.......", "KWK.........", "KK.........."],
  shell: ["............", "....KKKK....", "..KKXXXXKK..", ".KXXKXXKXXK.", ".KXXKXXKXXK.", "KXKXKXXKXKXK", "KXKXKXXKXKXK", "KXKXXKKXXKXK", ".KXKXXXXKXK.", "..KKXXXXKK..", "....KKKK....", "............"],
  mask: ["............", ".KKKKKKKKKK.", "KXXXXXXXXXXK", "KXKKKXXKKKXK", "KXKWKXXKWKXK", "KXXXXXXXXXXK", "KXXXXKKXXXXK", ".KXXXXXXXXK.", ".KXKKKKKKXK.", "..KXXXXXXK..", "...KKKKKK...", "............"],
  orb: ["............", "....KKKK....", "..KKXXXXKK..", ".KXWWXXXXxK.", ".KXWXXXXXxK.", "KXXXXXXXXxxK", "KXXXXXXXXxxK", ".KXXXXXXxxK.", ".KXXXXxxxxK.", "..KKxxxxKK..", "....KKKK....", "............"],
  rune: ["............", "...KKKKKK...", "..KggggggK..", ".KggXggXggK.", ".KggXggXggK.", ".KggXXXXggK.", ".KgggXXgggK.", ".KgggXXgggK.", ".KggXggXggK.", ".KggggggggK.", ".KKKKKKKKKK.", "............"],
};

// Map colours for each era: [main, speckle] for every kind of ground.
// 0 grass  1 rough grass  2 path  3 road  4 building  5 water  6 trees  7 open ground
export const GROUND = {
  realm: [["#5fa84d", "#4f9643"], ["#4f9643", "#437f39"], ["#c2a06a", "#a88856"], ["#a9a595", "#8f8b7c"], ["#b0664a", "#8e4d36"], ["#3e8ed0", "#5aa6e0"], ["#2f7a3f", "#215c2e"], ["#86bf63", "#76b056"]],
  neon: [["#1c2b45", "#17233a"], ["#17233a", "#1f3352"], ["#3a2f6b", "#4b3c86"], ["#2a2550", "#39e0d0"], ["#4a2a7a", "#e83f9c"], ["#0c4f73", "#1389b8"], ["#17524a", "#1f7a66"], ["#232044", "#2c2856"]],
  waste: [["#7c7a4c", "#6b693f"], ["#6b693f", "#5a5834"], ["#93744f", "#7d6140"], ["#5d5b58", "#4b4947"], ["#6e5a50", "#4f403a"], ["#48685c", "#3a564b"], ["#4c5a36", "#3b4729"], ["#8f8a62", "#7f7a55"]],
};
export const SKY = {
  realm: ["#0d1030", "#161a4a", "#232a6b", "#f7f3e3", "#0a1a14"],
  neon: ["#0a0618", "#160a33", "#2a0f55", "#39e0d0", "#12081f"],
  waste: ["#0c0f0c", "#141c14", "#1e2b1c", "#d8e0a0", "#080a08"],
};
export const ACCENT = { realm: "#f2b632", neon: "#39e0d0", waste: "#b5d334" };
