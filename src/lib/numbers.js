// ---------- the catalog numbers of the mods' items. The same file in Custom Kits and Technique Colours: a change here goes to both.
// VRFW 0.5.0 gives an item with no pinned number one taken from its key, 1..8191. Two items on the same number: one of them is not
// made, and is missing in the game («both take number … (not created)» in loader.log). So a new item takes the first name whose
// number no other mod has. The items already made never change: the saves know them by their name.
// mods\game-numbers.txt, written by link-mods.ps1, has the pins and the apps' own mods of the game's mods folder.
// shortcut: other mods' items with no pin (made without these apps) are not seen, read their keys too if they clash
const LAST_GAME_NUMBER = 7635;
// the numbers of the game's own items (7.2.1)
// shortcut: a fixed list, make it again (with LAST_GAME_NUMBER) when a game update adds items
const GAME_NUMBERS = new Set('1-83,99,115,131,147,163,179,201-224,233-263,605-608,611-645,647-714,716-745,801-866,1401-1480,1482,1484-1485,1487,1489-1580,1582-1584,1586-1600,1616-1697,1813-1893,2013-2094,2201-2208,2401-2409,2501-2502,2504-2512,2515-2564,2601-2710,3001-3031,3033-3035,3038-3078,3080-3081,3083,3085-3098,3101-3108,3110-3124,3126-3128,3130,3132-3135,3137-3158,3162-3173,3175-3199,3214,3225-3227,3231,3243,3275,3286,3301,3317,3409,3417-3442,3444-3496,3498-3556,3560-3561,3565-3666,3700-3703,3705-3796,3802,3804-3872,3901-3910,3912,3914-3931,4001-4065,4067-4192,4195-4239,4241,4243,4245-4342,4344-4345,4347-4351,4354-4359,4361-4371,4501-4516,5001-5065,5067-5090,5093-5107,5109-5110,5112-5151,5154-5156,5158-5171,5501-5592,5594-5595,5597-5614,5617-5618,5620,5622-5654,5656-5661,5663-5666,5668-5678,6001-6114,6116-6144,6146-6149,6152-6157,6159-6191,6501,6557-6561,6600-6906,6909-6986,7001-7018,7020,7101-7141,7201-7240,7251-7293,7297,7301-7340,7351-7391,7395-7419,7427,7434,7500,7601-7635'.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); }));
const OFFICIAL_MODS = ['VRFW', 'VictoryRoadDeluxe', 'InazumaFantasy', 'YokaiEleven', 'BasicQOL', 'StrikersXtreme'];
// the moves of the official mods with no pin of their own (0.6.0): VRFW takes their number from the key, as it does with ours
// shortcut: a fixed list, make it again when an official update adds moves with no pin
const OFFICIAL_UNPINNED = Object.entries({
  InazumaFantasy: 'blue_dance crimson_sword devil_hand_x frozen_clearance god_delete ice_bullet infinite_darkness inner_soul mix_bungee_ball_burst mix_disaster_strike mix_falling_planet mix_fire_drill mix_rotary_sander negative_storm oblivion_strike ragnard white_ash',
  VictoryRoadDeluxe: 'astro_break_ares attack_scan_ares brilliant_move bungee_ball_burst_new_year devoramentes_abyss devoramentes_eclipse devoramentes_jaws devoramentes_tendrils foul_offence_ares heavens_time_ares illusory_ball_ares infinite_wall_ao mix_bungee_ball_burst mix_disaster_strike mix_falling_planet mix_fire_drill mix_rotary_sander mount_fuji_sunrise shot_pocket_ares the_wall_ares toughness_block_ares tsunami_wall_ares warp_drive_ares',
}).flatMap(([mod, moves]) => moves.split(' ').map(x => `${mod}.${mod}.${x}#catalog`));
const crcOf = s => { let c = -1; for (const b of new TextEncoder().encode(s)) { c ^= b; for (let i = 0; i < 8; i++) c = c >>> 1 ^ (c & 1 ? 0xEDB88320 : 0); } return ~c >>> 0; };
// the number VRFW gives a key: the first of its tries that is not taken (the first try falls after the game's numbers)
function itemNumber(key, taken) {
  const after = 8191 - LAST_GAME_NUMBER;
  for (let i = 0; i < 8191; i++) {
    const x = i ? crcOf(`${key}#${i}`) % 8191 : crcOf(key) % after, n = x < after ? LAST_GAME_NUMBER + 1 + x : x - after + 1;
    if (!taken.has(n)) return n;
  }
  return 0;
}
const spiritItem = (uid, block, s) => `${s.key.slice(0, 3)}_${uid}_${s.key[1] === 'k' ? 'k' : 'a'}${600000 + block * 250 + s.n % 250}`;
// the keys of the items of a mod made with one of the apps, from the state kept in its mod.toml
function itemKeys(mod, s) {
  const old = (x, w, n) => x.item || w + String(x.n).padStart(n, '0');
  return [...(s.kits || []).map(k => `${mod}.${old(k, 'kit_', 4)}`), ...(s.emblems || []).map(e => `${mod}.${old(e, 'emblem_', 3)}`),
    ...(s.techs || []).filter(t => !t.spirit).map(t => `${mod}.${mod}.${t.id || 'tc_' + t.n}#catalog`),
    ...(s.spirits || []).map(x => `${mod}.${spiritItem(s.uid, s.block, x)}#catalog`)];
}
// the first n, from `first`, whose item (keyOf(n)) has a number of its own. text: game-numbers.txt; mine: the mods open in the app, [folder, state]
function freeItem(text, mine, first, keyOf) {
  const official = new Set(GAME_NUMBERS), pinned = new Set(GAME_NUMBERS), used = new Set(), keys = new Set([...OFFICIAL_UNPINNED, ...mine.flatMap(([mod, s]) => itemKeys(mod, s))]);
  let mod = '';
  for (const line of text.split(/\r?\n/)) {
    const id = line.match(/^id\s*=\s*"(.+?)"/), pin = line.match(/^"(.+)"\s*=\s*(\d+)/), state = line.match(/^# (?:CUSTOMKITS|TECHCOLOURS) (\{.*)/);
    if (id) mod = id[1];
    else if (pin) { pinned.add(+pin[2]); used.add(+pin[2]); if (OFFICIAL_MODS.includes(mod)) official.add(+pin[2]); }
    else if (state) try { for (const k of itemKeys(mod, JSON.parse(state[1]))) keys.add(k); } catch (e) { console.warn(`[numbers] ${mod}: ${e.message}`); }
  }
  // VRFW steps over the pins of every mod (0.6.0: seen with VictoryRoadDeluxe's); a name must be free with the official ones alone too, as others may not have those mods
  const numbers = k => [itemNumber(k, official), itemNumber(k, pinned)];
  for (const k of keys) for (const n of numbers(k)) used.add(n);
  for (let n = first; n < first + 200; n++) if (!keys.has(keyOf(n)) && !numbers(keyOf(n)).some(x => used.has(x))) return n;
  return first;
}
// The items already made whose number a move of the official mods also takes: each gets a pin on a free number. Their names stay, so
// the saves keep them. Answers { key: number }; had: the pins given before, kept while no other mod has that number.
function clashPins(text, mod, s, had = {}) {
  const pinned = new Set(GAME_NUMBERS), out = {};
  let id = '';
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^id\s*=\s*"(.+?)"/), pin = line.match(/^"(.+)"\s*=\s*(\d+)/);
    if (m) id = m[1]; else if (pin && id !== mod) pinned.add(+pin[2]);
  }
  const keys = itemKeys(mod, s), theirs = new Set(OFFICIAL_UNPINNED.map(k => itemNumber(k, pinned)));
  const taken = new Set([...pinned, ...theirs, ...keys.map(k => itemNumber(k, pinned)), ...Object.values(had)]);
  for (const k of keys) {
    if (had[k] && !pinned.has(had[k]) && !theirs.has(had[k])) out[k] = had[k];
    else if (had[k] || theirs.has(itemNumber(k, pinned))) taken.add(out[k] = itemNumber(k, taken));
  }
  return out;
}
const ITEM_PINS = 'Framework/NumberPins/item_catalog.toml';
const itemPinsToml = pins => Object.keys(pins || {}).length ? `type = "VRFW.Framework.NumberPins"\n# the items whose number another mod also takes: a free one\nspace = "item_catalog"\n\n[numbers]\n` + Object.entries(pins).map(([k, n]) => `"${k}" = ${n}\n`).join('') : '';
