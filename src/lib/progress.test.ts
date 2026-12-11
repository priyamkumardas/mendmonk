import { describe, expect, it } from 'vitest';
import { currentStreak, totalCheckIns } from './progress';
import { addDays, monthGrid, programDay } from './dates';
import { PROGRAM, planForDay, stageForDay } from '../data/program';

const log = (date: string, mood?: number) => ({ date, completed: mood ? [] : ['d1-0'], mood });

describe('dates', () => {
  it('counts program days from the start date', () => {
    expect(programDay('2026-12-01', '2026-12-01')).toBe(1);
    expect(programDay('2026-12-01', '2027-01-01')).toBe(32);
  });
  it('adds days across month ends', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });
  it('builds Monday-first month grids', () => {
    const grid = monthGrid(2026, 11); // December 2026 starts on a Tuesday
    expect(grid[0][0]).toBeNull();
    expect(grid[0][1]).toBe('2026-12-01');
    expect(grid.every((w) => w.length === 7)).toBe(true);
  });
});

describe('streaks', () => {
  it('counts consecutive check-ins up to today', () => {
    const logs = { '2026-12-09': log('2026-12-09', 3), '2026-12-10': log('2026-12-10'), '2026-12-11': log('2026-12-11', 4) };
    expect(currentStreak(logs, '2026-12-11')).toBe(3);
  });
  it('keeps yesterday’s streak if today is not checked in yet', () => {
    const logs = { '2026-12-10': log('2026-12-10', 2) };
    expect(currentStreak(logs, '2026-12-11')).toBe(1);
  });
  it('breaks on a gap and ignores empty logs', () => {
    const logs = {
      '2026-12-08': log('2026-12-08', 2),
      '2026-12-10': { date: '2026-12-10', completed: [] },
      '2026-12-11': log('2026-12-11', 5),
    };
    expect(currentStreak(logs, '2026-12-11')).toBe(1);
    expect(totalCheckIns(logs)).toBe(2);
  });
});

describe('program', () => {
  it('has 30 days with tasks', () => {
    expect(PROGRAM).toHaveLength(30);
    PROGRAM.forEach((d, i) => {
      expect(d.day).toBe(i + 1);
      expect(d.tasks.length).toBeGreaterThanOrEqual(3);
    });
  });
  it('maps days to stages', () => {
    expect(stageForDay(1).name).toBe('Survive');
    expect(stageForDay(8).name).toBe('Rebuild');
    expect(stageForDay(30).name).toBe('Grow');
    expect(planForDay(99).day).toBe(30);
  });
});
