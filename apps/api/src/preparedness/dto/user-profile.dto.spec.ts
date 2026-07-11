import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UserProfileDto } from './user-profile.dto';

const VALID_PROFILE = {
  location: { city: 'Bengaluru' },
  familySize: 4,
  dwellingType: 'apartment',
  hasElderlyOrDisabled: false,
  hasPets: true,
  floodProneArea: 'unknown',
  language: 'en',
};

async function validateInput(input: Record<string, unknown>) {
  const dto = plainToInstance(UserProfileDto, input);
  return validate(dto);
}

describe('UserProfileDto', () => {
  it('accepts a fully valid profile', async () => {
    const errors = await validateInput(VALID_PROFILE);
    expect(errors).toHaveLength(0);
  });

  it('rejects a family size of 0', async () => {
    const errors = await validateInput({ ...VALID_PROFILE, familySize: 0 });
    expect(errors.some((e) => e.property === 'familySize')).toBe(true);
  });

  it('rejects a family size above 30', async () => {
    const errors = await validateInput({ ...VALID_PROFILE, familySize: 31 });
    expect(errors.some((e) => e.property === 'familySize')).toBe(true);
  });

  it('rejects an unrecognized dwelling type', async () => {
    const errors = await validateInput({ ...VALID_PROFILE, dwellingType: 'castle' });
    expect(errors.some((e) => e.property === 'dwellingType')).toBe(true);
  });

  it('rejects an unsupported language code', async () => {
    const errors = await validateInput({ ...VALID_PROFILE, language: 'fr' });
    expect(errors.some((e) => e.property === 'language')).toBe(true);
  });

  it('rejects a profile missing location entirely', async () => {
    const { location, ...withoutLocation } = VALID_PROFILE;
    const errors = await validateInput(withoutLocation);
    expect(errors.some((e) => e.property === 'location')).toBe(true);
  });

  it('rejects additionalContext over the length limit', async () => {
    const errors = await validateInput({ ...VALID_PROFILE, additionalContext: 'a'.repeat(201) });
    expect(errors.some((e) => e.property === 'additionalContext')).toBe(true);
  });
});
