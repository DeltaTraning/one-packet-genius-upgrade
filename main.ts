import { mkdirSync, writeFileSync } from 'node:fs';

// One Packet, One Genius Upgrade (make.fun)
// One vivid sentence, 148 characters: the single best real-world upgrade
// for a packet of instant noodles. The judge rewards freshness: the brief
// explicitly says to go past the obvious egg, cheese or chili oil — so the
// upgrade here is Kewpie mayo whisked into the broth, which emulsifies it
// into a glossy, silky, tonkotsu-like richness.
const LINE =
  'Whisk a spoonful of Kewpie mayo into the broth and it turns glossy, silky, and rich, like a tonkotsu bowl simmered all day instead of three minutes.';

// The sealed scorer only accepts 1-180 characters: refuse to write an
// entry that could never pass the gate.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
