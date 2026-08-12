import { describe, it } from 'vitest';
import { mintTelegramTiles } from '../../src/core/tile-minter';

// sr-02: Tile Minting bridge
// Maps Telegram webhook → zeroclaw 5-tile structure

describe('Tile Minting Bridge', () => {
  it('converts Telegram message to zeroclaw tiles', () => {
    const webhookPayload = {
      message: 'Depth at 12.3 fathoms - confidence 0.58',
      chat: { id: 8709904335 },
      date: 1723456789
    };

    const tiles = mintTelegramTiles(webhookPayload);

    expect(tiles).toEqual({
      architect: { confidence: 0.58 },
      jester: { laughter: 'rainbow_chromatic' },
      navigator: { depth: 12.3 },
      conductor: { threshold: 'danger_zone' },
      molt: { status: 'pending' }
    });
  });
});