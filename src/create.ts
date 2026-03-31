import { expandFn } from '#bemedev/globals/utils/expandFn';
import * as v from 'valibot';
import { identity } from './helpers';
import { partialCall } from './partialCall';
import type {
  AsyncFn,
  AsyncSafeFn,
  AsyncStrictFn,
  AsyncTupleFn,
  Bs,
  SafeFn,
  StrictFn,
  SyncFn,
  TupleFn,
} from './types';

export const create = <const T extends Bs = Bs>(schema: T) => {
  const __sync = partialCall.build(v.parse<T>, schema);
  const _sync = __sync<SyncFn<T>>;
  const input = identity<v.InferInput<T>>;
  const safe = partialCall.build(v.safeParse<T>, schema)<SafeFn<T>>;
  const strict = __sync<StrictFn<T>>;

  const tuple: TupleFn<T> = expandFn(
    (...inputs) => {
      const out = inputs.map(item => v.parse(schema, item));
      return out as any;
    },
    {
      // @ts-expect-error - Intentional
      withConfig: (config, ...inputs) => {
        const out = inputs.map(item => v.parse(schema, item, config));
        return out as any;
      },
    },
  );

  const __async = partialCall.build(v.parseAsync<T>, schema);
  const _async = __async<AsyncFn<T>>;

  const _asyncSafe = partialCall.build(v.safeParseAsync<T>, schema)<
    AsyncSafeFn<T>
  >;

  const _asyncStrict = __async<AsyncStrictFn<T>>;

  const _asyncTuple: AsyncTupleFn<T> = expandFn(
    (...inputs) => {
      const out = inputs.map(item => v.parseAsync(schema, item));
      return out as any;
    },
    {
      // @ts-expect-error - Intentional
      withConfig: (config, ...inputs) => {
        const out = inputs.map(item =>
          v.parseAsync(schema, item, config),
        );
        return out as any;
      },
    },
  );

  return expandFn(_sync, {
    input,
    safe,
    strict,
    typed: _sync,
    tuple: tuple,
    async: expandFn(_async, {
      safe: _asyncSafe,
      strict: _asyncStrict,
      typed: _async,
      tuple: _asyncTuple,
    }),
  });
};
