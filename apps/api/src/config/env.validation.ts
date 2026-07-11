import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().default(4000),
  CORS_ORIGIN: Joi.string().uri().required(),
  GEMINI_API_KEY: Joi.string().required(),
  GEMINI_MODEL: Joi.string().default('gemini-flash-latest'),
  OPENWEATHER_API_KEY: Joi.string().required(),
  WEATHER_CACHE_TTL_SECONDS: Joi.number().default(600),
  THROTTLE_TTL_SECONDS: Joi.number().default(60),
  THROTTLE_LIMIT: Joi.number().default(30),
});
