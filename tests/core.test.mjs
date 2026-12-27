// @ts-check

import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
/** @type {typeof import('../site/scripts/core/digitUtils.js')} */
const digitUtils = require('../site/scripts/core/digitUtils.js');
/** @type {typeof import('../site/scripts/core/laggaMath.js')} */
const laggaMath = require('../site/scripts/core/laggaMath.js');

describe('digitUtils pure normalizer', () => {
  it('converts Devanagari numerals 0-9 into ASCII digits', () => {
    expect(digitUtils.normalizeDigits('०१२३४५६७८९')).toBe('0123456789');
    expect(digitUtils.normalizeDigits(' ५.५ ')).toBe('5.5');
    expect(digitUtils.normalizeDigits('१,३६१.२५')).toBe('1361.25');
  });

  it('parses localized numbers safely with fallback and minimum bounds', () => {
    expect(digitUtils.parseLocalizedFloat('६.५', 5.5)).toBe(6.5);
    expect(digitUtils.parseLocalizedFloat('invalid', 5.5)).toBe(5.5);
    expect(digitUtils.parseLocalizedFloat('', 5.5)).toBe(5.5);
    expect(digitUtils.parseLocalizedFloat('-3', 0, 0)).toBe(0);
  });
});

describe('laggaMath 64-bit conversions', () => {
  it('matches Bihar standard 5.5 Haath formulas accurately', () => {
    const metrics = laggaMath.getLaggaMetrics('५.५');
    expect(metrics.haath).toBe(5.5);
    expect(metrics.laggaFeet).toBeCloseTo(8.25, 8);
    expect(metrics.dhurSqFt).toBeCloseTo(68.0625, 8);
    expect(metrics.kathaSqFt).toBeCloseTo(1361.25, 8);
    expect(metrics.bighaSqFt).toBeCloseTo(27225, 8);
  });

  it('clamps out-of-range Haath inputs between 4.0 and 9.0', () => {
    expect(laggaMath.getLaggaMetrics(2.0).haath).toBe(4.0);
    expect(laggaMath.getLaggaMetrics(12.0).haath).toBe(9.0);
  });

  it('maintains parity between English and Devanagari plot area calculations', () => {
    const enKatha = laggaMath.computeLaggaAreaBreakdown('5.5', '1', 'katha');
    const hiDhur = laggaMath.computeLaggaAreaBreakdown('५.५', '२०', 'dhur');

    expect(enKatha.sqFeet).toBeCloseTo(1361.25, 6);
    expect(enKatha.decimals).toBeCloseTo(3.125, 6);
    expect(enKatha.katha).toBe(1);
    expect(enKatha.dhur).toBe(0);

    expect(hiDhur.sqFeet).toBeCloseTo(enKatha.sqFeet, 6);
    expect(hiDhur.totalDhur).toBeCloseTo(20, 6);
  });

  it('handles zero or negative invalid inputs without NaN', () => {
    const empty = laggaMath.computeLaggaAreaBreakdown('5.5', '-5', 'bigha');
    expect(empty.sqMeters).toBe(0);
    expect(empty.sqFeet).toBe(0);
    expect(empty.bigha).toBe(0);
  });
});
