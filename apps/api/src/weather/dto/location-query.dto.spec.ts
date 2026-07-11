import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { LocationQueryDto } from './location-query.dto';

async function validateInput(input: Record<string, unknown>) {
  const dto = plainToInstance(LocationQueryDto, input);
  return validate(dto);
}

describe('LocationQueryDto', () => {
  it('accepts a city-only query', async () => {
    const errors = await validateInput({ city: 'Bengaluru' });
    expect(errors).toHaveLength(0);
  });

  it('accepts a lat/lon-only query', async () => {
    const errors = await validateInput({ lat: 12.97, lon: 77.59 });
    expect(errors).toHaveLength(0);
  });

  it('rejects a query with neither city nor coordinates', async () => {
    const errors = await validateInput({});
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((e) => e.property === 'city')).toBe(true);
  });

  it('rejects an out-of-range latitude', async () => {
    const errors = await validateInput({ lat: 200, lon: 77.59 });
    expect(errors.some((e) => e.property === 'lat')).toBe(true);
  });

  it('rejects a city name over the length limit', async () => {
    const errors = await validateInput({ city: 'a'.repeat(101) });
    expect(errors.some((e) => e.property === 'city')).toBe(true);
  });

  it('accepts an optional countryCode alongside city', async () => {
    const errors = await validateInput({ city: 'Bengaluru', countryCode: 'IN' });
    expect(errors).toHaveLength(0);
  });
});
