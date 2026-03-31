import * as v from 'valibot';
import { create } from './create';

describe('#01 => create', () => {
  const schema = v.string();
  const parser = create(schema);
  const safeValid = parser.safe('hello');
  const safeInvalid = parser.safe(42);
  const strictValid = parser.strict('hello');
  const typedValid = parser.typed('hello');
  const tupleValid = parser.tuple('hello', 'world');

  test('#01 => is a function', () => {
    expect(typeof parser).toBe('function');
  });

  test('#02 => is defined', () => expect(parser).toBeDefined());

  test('#03 => sync: valid input returns "hello"', () => {
    expect(parser('hello')).toBe('hello');
  });

  test('#04 => sync: invalid input throws', () => {
    expect(() => parser(42 as any)).toThrow();
  });

  test('#05 => .input is a function', () => {
    expect(typeof parser.input).toBe('function');
  });

  test('#06 => .input returns identity', () => {
    expect(parser.input('hello')).toBe('hello');
  });

  test('#07 => .safe valid: success is true', () => {
    expect(safeValid.success).toBe(true);
  });

  test('#08 => .safe valid: output is "hello"', () => {
    expect(safeValid.success && safeValid.output).toBe('hello');
  });

  test('#09 => .safe invalid: success is false', () => {
    expect(safeInvalid.success).toBe(false);
  });

  test('#10 => .safe invalid: issues are defined', () => {
    if (safeInvalid.success) throw new Error();
    expect(safeInvalid.issues).toBeDefined();
  });

  test('#11 => .strict valid: returns "hello"', () => {
    expect(strictValid).toBe('hello');
  });

  test('#12 => .strict invalid: throws', () => {
    expect(() => parser.strict(42)).toThrow();
  });

  test('#13 => .typed valid: returns "hello"', () => {
    expect(typedValid).toBe('hello');
  });

  test('#14 => .typed invalid: throws', () => {
    expect(() => parser.typed(42 as any)).toThrow();
  });

  test('#15 => .tuple valid: first element is "hello"', () => {
    expect(tupleValid[0]).toBe('hello');
  });

  test('#16 => .tuple valid: second element is "world"', () => {
    expect(tupleValid[1]).toBe('world');
  });

  test('#17 => .tuple invalid: throws', () => {
    expect(() => parser.tuple(42 as any)).toThrow();
  });

  test('#18 => .tuple.withConfig is a function', () => {
    expect(typeof parser.tuple.withConfig).toBe('function');
  });

  test('#19 => .tuple.withConfig works', () => {
    expect(parser.tuple.withConfig({}, 'dara', 'data')).toStrictEqual([
      'dara',
      'data',
    ]);
  });

  test('#20=> .tuple.withConfig invalid, throw', () => {
    expect(() =>
      parser.tuple.withConfig({}, 'dara', 42 as any),
    ).toThrow();
  });

  test('#21 => .async valid: resolves "hello"', async () => {
    const result = await parser.async('hello');
    expect(result).toBe('hello');
  });

  test('#22 => .async invalid: rejects', async () => {
    await expect(parser.async(42 as any)).rejects.toThrow();
  });

  test('#23 => .async.safe valid: success is true', async () => {
    const result = await parser.async.safe('hello');
    expect(result.success).toBe(true);
  });

  test('#24 => .async.safe valid: output is "hello"', async () => {
    const result = await parser.async.safe('hello');
    expect(result.success && result.output).toBe('hello');
  });

  test('#25 => .async.safe invalid: success is false', async () => {
    const result = await parser.async.safe(42);
    expect(result.success).toBe(false);
  });

  test('#26 => .async.strict valid: resolves "hello"', async () => {
    const result = await parser.async.strict('hello');
    expect(result).toBe('hello');
  });

  test('#27 => .async.strict invalid: rejects', async () => {
    await expect(parser.async.strict(42)).rejects.toThrow();
  });

  test('#28 => .async.typed valid: resolves "hello"', async () => {
    const result = await parser.async.typed('hello');
    expect(result).toBe('hello');
  });

  test('#29 => .async.typed invalid: rejects', async () => {
    await expect(parser.async.typed(42 as any)).rejects.toThrow();
  });

  test('#30 => .async.tuple valid: first resolves "hello"', async () => {
    const [first] = parser.async.tuple('hello', 'world');
    expect(await first).toBe('hello');
  });

  test('#31 => .async.tuple valid: tuple[1] resolves "world"', async () => {
    const [, second] = parser.async.tuple('hello', 'world');
    expect(await second).toBe('world');
  });

  test('#32 => .async.tuple invalid: first rejects', async () => {
    const [first] = parser.async.tuple(42 as any);
    await expect(first).rejects.toThrow();
  });

  test('#33 => .async.tuple.withConfig is a function', () => {
    expect(typeof parser.async.tuple.withConfig).toBe('function');
  });

  test('#34 => .async.tuple.withConfig resolves "hello"', async () => {
    const [first] = parser.async.tuple.withConfig({}, 'hello');
    expect(await first).toBe('hello');
  });
});
