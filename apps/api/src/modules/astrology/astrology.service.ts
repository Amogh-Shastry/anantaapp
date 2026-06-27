import { Injectable } from '@nestjs/common';
import type { AstrologyProfile, BirthDetails } from '@ananta/types';

const RASHIS = [
  'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya',
  'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena',
];
const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu',
  'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta',
  'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
  'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
  'Uttara Bhadrapada', 'Revati',
];
const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
const TITHIS = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami'];
const VARAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Computes the internal Vedic astrology profile from birth details.
 *
 * IMPORTANT: This is a deterministic, simplified placeholder — NOT astronomically
 * accurate. A production deployment plugs a real ephemeris (e.g. Swiss Ephemeris)
 * in behind this same interface. Either way, these values are stored securely and
 * are NEVER displayed by default — they only personalize reflections and guidance.
 */
@Injectable()
export class AstrologyService {
  compute(birth: BirthDetails): AstrologyProfile {
    const date = new Date(birth.dateOfBirth);
    const seed = this.seedFrom(birth);
    const dayOfYear = this.dayOfYear(date);

    const moonSign = RASHIS[(dayOfYear + seed) % 12]!;
    const sunSign = RASHIS[Math.floor(dayOfYear / 30.4) % 12]!;
    const ascendant = RASHIS[(seed * 7) % 12]!;
    const nakshatra = NAKSHATRAS[(dayOfYear + seed * 3) % NAKSHATRAS.length]!;

    return {
      moonSign,
      nakshatra,
      ascendant,
      birthChart: {
        houses: this.houses(seed),
        ascendant,
        moonSign,
        sunSign,
        nakshatra,
      },
      planetaryPeriods: this.dashas(date, seed),
      panchang: {
        tithi: TITHIS[(dayOfYear + seed) % TITHIS.length]!,
        nakshatra,
        yoga: `Yoga-${((dayOfYear + seed) % 27) + 1}`,
        karana: `Karana-${((dayOfYear + seed) % 11) + 1}`,
        vara: VARAS[date.getDay()]!,
      },
      computedAt: new Date().toISOString(),
    };
  }

  private seedFrom(birth: BirthDetails): number {
    let h = 0;
    for (const ch of `${birth.dateOfBirth}|${birth.birthPlace}|${birth.birthTime ?? ''}`) {
      h = (h * 31 + ch.charCodeAt(0)) % 100000;
    }
    return Math.abs(h);
  }

  private dayOfYear(date: Date): number {
    const start = new Date(date.getFullYear(), 0, 0);
    return Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  }

  private houses(seed: number): Record<string, string[]> {
    const houses: Record<string, string[]> = {};
    for (let i = 1; i <= 12; i++) houses[String(i)] = [];
    PLANETS.forEach((planet, idx) => {
      const house = String((((seed + idx * 5) % 12) + 1));
      houses[house]!.push(planet);
    });
    return houses;
  }

  private dashas(birth: Date, seed: number): AstrologyProfile['planetaryPeriods'] {
    const start = new Date(birth);
    return PLANETS.slice(0, 3).map((planet, i) => {
      const periodStart = new Date(start);
      periodStart.setFullYear(periodStart.getFullYear() + (seed % 6) + i * 7);
      const periodEnd = new Date(periodStart);
      periodEnd.setFullYear(periodEnd.getFullYear() + 7);
      return {
        planet,
        startDate: periodStart.toISOString().slice(0, 10),
        endDate: periodEnd.toISOString().slice(0, 10),
        level: 'maha' as const,
      };
    });
  }
}
