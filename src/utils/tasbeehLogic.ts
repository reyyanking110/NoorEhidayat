import type { TasbeehPreset } from '../types';

export interface TasbeehProgressInfo {
  totalCount: number;
  targetCount: number;
  currentStageIndex: number;
  currentStageCount: number;
  currentStageTarget: number;
  completedCycles: number;
  isComplete: boolean;
}

/**
 * Computes active stage and progress for single-stage or multi-stage Tasbeeh (e.g. Tasbeeh Fatimah al-Zahra 34+33+33).
 */
export function getTasbeehStageProgress(
  preset: Pick<TasbeehPreset, 'stages' | 'defaultTarget'>,
  count: number,
  customTarget?: number
): TasbeehProgressInfo {
  const safeCount = Math.max(0, Math.floor(count));
  const stages = preset.stages;

  if (stages.length > 1) {
    const cycleTotal = stages.reduce((acc, s) => acc + s.count, 0);
    const completedCycles = cycleTotal > 0 ? Math.floor(safeCount / cycleTotal) : 0;
    const withinCycle = cycleTotal > 0 ? safeCount % cycleTotal : 0;

    // If user just reached exact cycle boundary (safeCount > 0 and withinCycle === 0), mark completed at last stage
    if (safeCount > 0 && withinCycle === 0) {
      const last = stages[stages.length - 1];
      return {
        totalCount: safeCount,
        targetCount: cycleTotal,
        currentStageIndex: stages.length - 1,
        currentStageCount: last.count,
        currentStageTarget: last.count,
        completedCycles,
        isComplete: true,
      };
    }

    let remaining = withinCycle;
    for (let i = 0; i < stages.length; i++) {
      if (remaining < stages[i].count) {
        return {
          totalCount: safeCount,
          targetCount: cycleTotal,
          currentStageIndex: i,
          currentStageCount: remaining,
          currentStageTarget: stages[i].count,
          completedCycles,
          isComplete: false,
        };
      }
      remaining -= stages[i].count;
    }
  }

  const targetCount = Math.max(1, customTarget ?? preset.defaultTarget);
  const completedCycles = Math.floor(safeCount / targetCount);
  const currentInCycle = safeCount > 0 && safeCount % targetCount === 0 ? targetCount : safeCount % targetCount;
  return {
    totalCount: safeCount,
    targetCount,
    currentStageIndex: 0,
    currentStageCount: currentInCycle,
    currentStageTarget: targetCount,
    completedCycles,
    isComplete: safeCount > 0 && safeCount % targetCount === 0,
  };
}

export function incrementTasbeehCount(current: number, step = 1): number {
  return Math.max(0, Math.floor(current) + step);
}

export function decrementTasbeehCount(current: number, step = 1): number {
  return Math.max(0, Math.floor(current) - Math.max(1, Math.floor(step)));
}

export interface TasbeehBeadPosition {
  index: number; // 0-based bead index
  slot: number; // 0..beadCount (1 slot is the active physical thumb gap)
  angleDeg: number; // SVG rotation angle around center (0 = 12 o'clock top)
  state: 'counted' | 'active' | 'uncounted';
  isSeparatorAfter: boolean;
}

export interface TasbeehRingGeometry {
  beadCount: number;
  countedInRing: number;
  gapSlot: number;
  gapAngleDeg: number;
  beads: TasbeehBeadPosition[];
  separatorAnglesDeg: number[];
}

/**
 * Returns separator positions (bead indices after which a gold divider sits)
 * for 33, 34, 99, and 100 bead Tasbeeh modes.
 */
export function getTasbeehSeparatorIndices(
  beadCount: number,
  stageBreakpoints?: number[]
): number[] {
  if (stageBreakpoints && stageBreakpoints.length > 0) {
    return stageBreakpoints.filter((n) => n > 0 && n < beadCount);
  }
  if (beadCount === 100) return [34, 67];
  if (beadCount === 99) return [33, 66];
  if (beadCount === 34) return [11, 23];
  if (beadCount === 33) return [11, 22];
  return [];
}

/**
 * Computes individual bead positions around a circular cord with an Imam bead
 * fixed at top (0 deg = 12 o'clock) and ONE active empty gap slot.
 *
 * When countedInRing advances from k to k+1:
 *   - ONLY bead k slides one slot across the gap (slot k+1 -> slot k).
 *   - All other beads stay in their exact slots, giving realistic bead-by-bead motion.
 */
export function getTasbeehBeadPositions(
  beadCount: number,
  countedInRing: number,
  stageBreakpoints?: number[]
): TasbeehRingGeometry {
  const safeCount = Math.max(1, Math.floor(beadCount));
  const clampedCounted = Math.max(0, Math.min(safeCount, Math.floor(countedInRing)));

  // Leave a +/-18deg clearance around the Imam bead at 0 deg (12 o'clock)
  const startDeg = 18;
  const totalArcDeg = 324; // 18 deg .. 342 deg clockwise
  const slotStep = totalArcDeg / safeCount;
  const separatorSet = new Set(getTasbeehSeparatorIndices(safeCount, stageBreakpoints));

  const beads: TasbeehBeadPosition[] = [];
  for (let i = 0; i < safeCount; i++) {
    const isCounted = i < clampedCounted;
    // Counted beads sit in slots 0 .. clampedCounted-1; gap sits at slot clampedCounted;
    // Uncounted beads sit in slots clampedCounted+1 .. safeCount.
    const slot = isCounted ? i : i + 1;
    const angleDeg = startDeg + slot * slotStep;
    const state: TasbeehBeadPosition['state'] =
      isCounted && i === clampedCounted - 1
        ? 'active'
        : isCounted
        ? 'counted'
        : 'uncounted';

    beads.push({
      index: i,
      slot,
      angleDeg,
      state,
      isSeparatorAfter: separatorSet.has(i + 1),
    });
  }

  // Static decorative gold divider rings placed at 1/3 and 2/3 along the cord
  const separatorAnglesDeg = Array.from(separatorSet).map(
    (bp) => startDeg + (bp + 0.5) * slotStep
  );

  return {
    beadCount: safeCount,
    countedInRing: clampedCounted,
    gapSlot: clampedCounted,
    gapAngleDeg: startDeg + clampedCounted * slotStep,
    beads,
    separatorAnglesDeg,
  };
}

/** A closed strand with one thumb gap. Each increment moves the next bead
 * into the preceding gap, including across the end of each round. */
export function getCircularStrand(beadCount: number, count: number) {
  const size = Math.max(1, Math.floor(beadCount));
  const total = Math.max(0, Math.floor(count));
  const slots = size + 1;
  const separators = new Set(getTasbeehSeparatorIndices(size));
  const beads = Array.from({ length: size }, (_, index) => {
    const advances = Math.max(0, Math.floor((total + size - 1 - index) / size));
    const slot = ((index + 1 - advances) % slots + slots) % slots;
    return { index, slot, separator: separators.has(index + 1) };
  });
  const gapSlot = ((-Math.floor(total / size) + total % size) % slots + slots) % slots;
  return { beads, gapSlot, rounds: Math.floor(total / size) };
}

/** Position of the gap on a reusable strand. At either end the direction
 * reverses, so crossing a cycle boundary never teleports the other beads. */
export function getStrandPosition(count: number, beadCount: number): number {
  const size = Math.max(1, Math.floor(beadCount));
  const position = Math.max(0, Math.floor(count)) % (size * 2);
  return position <= size ? position : size * 2 - position;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Returns the index of the currently active Arabic verse/segment given playback time in seconds.
 * Returns -1 when no verse timing data applies yet.
 */
export function getSyncedVerseIndex(
  currentTimeSec: number,
  verses: { startSeconds?: number }[]
): number {
  if (!Number.isFinite(currentTimeSec) || currentTimeSec < 0) return -1;
  let active = -1;
  for (let i = 0; i < verses.length; i++) {
    const start = verses[i]?.startSeconds;
    if (typeof start === 'number' && Number.isFinite(start) && currentTimeSec >= start) {
      active = i;
    }
  }
  return active;
}
