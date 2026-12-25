import { describe, expect, it } from 'vitest';
import { CLUE_IDS, CLUES, SUSPECTS } from '../../src/data/mystery';
import { secondLetterDue, suspectsOf } from '../../src/systems/mystery';

describe('the mayor mystery', () => {
  it('has a hint for every clue, and suspects for those that point anywhere', () => {
    for (const id of CLUE_IDS) {
      expect(CLUES[id].hint.length, id).toBeGreaterThan(0);
      const who = CLUES[id].points;
      if (who) expect(SUSPECTS[who], id).toBeDefined();
    }
  });

  it("brings the mayor's second letter a week after the first", () => {
    expect(secondLetterDue('2026-09-27', '2026-10-03')).toBe(false);
    expect(secondLetterDue('2026-09-27', '2026-10-04')).toBe(true);
  });

  it('names each suspect once, in the order the clues point at them', () => {
    expect(suspectsOf(['welcome'])).toEqual([]);
    expect(suspectsOf(['rumour', 'wrapper', 'button'])).toEqual(['cornelius', 'moonPieMan']);
  });
});
