import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decrementTasbeehCount,
  formatAudioTime,
  getSyncedVerseIndex,
  getTasbeehBeadPositions,
  getTasbeehStageProgress,
  incrementTasbeehCount,
} from './tasbeehLogic';

const tasbeehFatimahPreset = {
  defaultTarget: 100,
  stages: [
    {
      arabic: 'اللَّهُ أَكْبَرُ',
      transliteration: 'Allahu Akbar',
      english: 'Allah is the Greatest',
      urdu: 'اللہ سب سے بڑا ہے',
      count: 34,
    },
    {
      arabic: 'الْحَمْدُ لِلَّهِ',
      transliteration: 'Alhamdulillah',
      english: 'All praise belongs to Allah',
      urdu: 'تمام تعریفیں اللہ کے لیے ہیں',
      count: 33,
    },
    {
      arabic: 'سُبْحَانَ اللَّهِ',
      transliteration: 'Subhanallah',
      english: 'Glory be to Allah',
      urdu: 'اللہ پاک ہے',
      count: 33,
    },
  ],
};

test('Tasbeeh Fatimah progresses smoothly through 34 Allahu Akbar, 33 Alhamdulillah, 33 Subhanallah', () => {
  const start = getTasbeehStageProgress(tasbeehFatimahPreset, 0);
  assert.equal(start.currentStageIndex, 0);
  assert.equal(start.currentStageCount, 0);
  assert.equal(start.currentStageTarget, 34);
  assert.equal(start.isComplete, false);

  const stage2Start = getTasbeehStageProgress(tasbeehFatimahPreset, 34);
  assert.equal(stage2Start.currentStageIndex, 1);
  assert.equal(stage2Start.currentStageCount, 0);
  assert.equal(stage2Start.currentStageTarget, 33);

  const stage3Mid = getTasbeehStageProgress(tasbeehFatimahPreset, 68);
  assert.equal(stage3Mid.currentStageIndex, 2);
  assert.equal(stage3Mid.currentStageCount, 1);
  assert.equal(stage3Mid.currentStageTarget, 33);

  const complete = getTasbeehStageProgress(tasbeehFatimahPreset, 100);
  assert.equal(complete.currentStageIndex, 2);
  assert.equal(complete.currentStageCount, 33);
  assert.equal(complete.completedCycles, 1);
  assert.equal(complete.isComplete, true);
});

test('incrementTasbeehCount and decrementTasbeehCount clamp at 0 cleanly', () => {
  assert.equal(incrementTasbeehCount(0), 1);
  assert.equal(incrementTasbeehCount(33), 34);
  assert.equal(incrementTasbeehCount(-5), 0);
  assert.equal(decrementTasbeehCount(0), 0);
  assert.equal(decrementTasbeehCount(1), 0);
  assert.equal(decrementTasbeehCount(34), 33);
});

test('getTasbeehBeadPositions moves exactly ONE bead per count across 33, 34, 99, 100 modes', () => {
  for (const mode of [33, 34, 99, 100]) {
    const r0 = getTasbeehBeadPositions(mode, 0);
    const r1 = getTasbeehBeadPositions(mode, 1);
    const r2 = getTasbeehBeadPositions(mode, 2);

    assert.equal(r0.beads.length, mode);
    assert.equal(r0.beads.filter((b) => b.state !== 'uncounted').length, 0);

    // Count 0 -> 1 moves ONLY bead 0 forward by 1 slot; beads 1..N-1 stay stationary
    const moved0to1 = r0.beads.filter((b, idx) => b.slot !== r1.beads[idx].slot);
    assert.equal(moved0to1.length, 1);
    assert.equal(moved0to1[0].index, 0);
    assert.equal(r1.beads[0].slot, 0);
    assert.equal(r1.beads[0].state, 'active');

    // Count 1 -> 2 moves ONLY bead 1 forward by 1 slot; bead 0 and 2..N-1 stay stationary
    const moved1to2 = r1.beads.filter((b, idx) => b.slot !== r2.beads[idx].slot);
    assert.equal(moved1to2.length, 1);
    assert.equal(moved1to2[0].index, 1);
    assert.equal(r2.beads[0].state, 'counted');
    assert.equal(r2.beads[1].state, 'active');
  }
});

test('formatAudioTime formats mm:ss with zero padding', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(9), '0:09');
  assert.equal(formatAudioTime(65), '1:05');
  assert.equal(formatAudioTime(NaN), '0:00');
});

test('getSyncedVerseIndex highlights matching Arabic segment at current audio timestamp', () => {
  const verses = [
    { startSeconds: 4.5 },
    { startSeconds: 29.5 },
    { startSeconds: 92.0 },
    { startSeconds: 235.6 },
  ];
  assert.equal(getSyncedVerseIndex(2.0, verses), -1);
  assert.equal(getSyncedVerseIndex(5.0, verses), 0);
  assert.equal(getSyncedVerseIndex(31.2, verses), 1);
  assert.equal(getSyncedVerseIndex(250.0, verses), 3);
});

test('strand crosses both ends with exactly one bead moving for every count', async () => {
  const { getStrandPosition } = await import('./tasbeehLogic');
  for (const size of [10, 33, 99, 100]) {
    for (let count = 0; count < size * 3; count++) {
      const before = getTasbeehBeadPositions(size, getStrandPosition(count, size));
      const after = getTasbeehBeadPositions(size, getStrandPosition(count + 1, size));
      assert.equal(before.beads.filter((bead, index) => bead.slot !== after.beads[index].slot).length, 1);
    }
  }
});

test('closed strand moves exactly the next bead into the gap across multiple rounds', async () => {
  const { getCircularStrand } = await import('./tasbeehLogic');
  for (const size of [33, 34, 99, 100]) {
    for (let count = 0; count < size * 4 + 1; count++) {
      const before = getCircularStrand(size, count);
      const after = getCircularStrand(size, count + 1);
      assert.equal(before.beads.length, size);
      assert.equal(new Set(before.beads.map((bead) => bead.slot)).size, size);
      assert.ok(before.beads.every((bead) => bead.slot !== before.gapSlot));
      const moved = before.beads.filter((bead, i) => bead.slot !== after.beads[i].slot);
      assert.equal(moved.length, 1);
      assert.equal(moved[0].index, count % size);
      assert.equal(after.beads[moved[0].index].slot, before.gapSlot);
      assert.equal((moved[0].slot - after.beads[moved[0].index].slot + size + 1) % (size + 1), 1);
      assert.equal(after.rounds, Math.floor((count + 1) / size));
      assert.deepEqual(getCircularStrand(size, count), before); // reconstructable after reload and undo
    }
  }
});
