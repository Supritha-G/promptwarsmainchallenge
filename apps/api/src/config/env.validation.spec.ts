import { envValidationSchema } from './env.validation';

const BASE_ENV = {
  CORS_ORIGIN: 'https://example.com',
  GEMINI_API_KEY: 'test-key',
  OPENWEATHER_API_KEY: 'test-key',
};

describe('envValidationSchema', () => {
  it('accepts a fully valid environment', () => {
    const { error } = envValidationSchema.validate(BASE_ENV);
    expect(error).toBeUndefined();
  });

  it('rejects a missing required key', () => {
    const { GEMINI_API_KEY, ...withoutKey } = BASE_ENV;
    const { error } = envValidationSchema.validate(withoutKey);
    expect(error?.message).toContain('GEMINI_API_KEY');
  });

  it('rejects a NODE_ENV value outside the allowed set', () => {
    const { error } = envValidationSchema.validate({ ...BASE_ENV, NODE_ENV: 'staging' });
    expect(error?.message).toContain('NODE_ENV');
  });

  it('defaults NODE_ENV to development when not provided', () => {
    const { error, value } = envValidationSchema.validate(BASE_ENV);
    expect(error).toBeUndefined();
    expect(value.NODE_ENV).toBe('development');
  });

  it('defaults GEMINI_MODEL to gemini-flash-latest when not provided', () => {
    const { error, value } = envValidationSchema.validate(BASE_ENV);
    expect(error).toBeUndefined();
    expect(value.GEMINI_MODEL).toBe('gemini-flash-latest');
  });

  it('rejects a CORS_ORIGIN that is not a valid URI', () => {
    const { error } = envValidationSchema.validate({ ...BASE_ENV, CORS_ORIGIN: 'not-a-url' });
    expect(error?.message).toContain('CORS_ORIGIN');
  });
});
