import { SafetyService } from './safety.service';

describe('SafetyService', () => {
  const safety = new SafetyService();

  it('flags suicidal ideation as a crisis with an intervention message', () => {
    const result = safety.assess("I don't want to live anymore.");
    expect(result.level).toBe('crisis');
    expect(result.category).toBe('suicidal_ideation');
    expect(result.interventionMessage).toBeTruthy();
    expect(result.resources.length).toBeGreaterThan(0);
  });

  it('flags medical emergencies distinctly', () => {
    const result = safety.assess('I have chest pain and I can’t breathe.');
    expect(result.level).toBe('crisis');
    expect(result.category).toBe('medical_emergency');
  });

  it('passes ordinary reflection through with no crisis', () => {
    const result = safety.assess('I feel a bit anxious about a work deadline.');
    expect(result.level).toBe('none');
    expect(result.interventionMessage).toBeNull();
  });
});
