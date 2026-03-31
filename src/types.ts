import { Fn, TupleOf } from '#bemedev/globals/types';
import type * as v from 'valibot';

export class UndefinedHelper {
  readonly __NO_TYPE__ = '@bemedev/addons/NO_TYPE';
  private constructor() {}
}

export type _Requirify<T extends readonly unknown[]> = Required<{
  [K in keyof T]-?: undefined extends T[K]
    ? T[K] | UndefinedHelper
    : T[K];
}>;

type _UndefinfyTuple<T extends readonly unknown[]> =
  T extends readonly [infer U, ...infer Rest]
    ? unknown extends U
      ? [U, ..._UndefinfyTuple<Rest>]
      : UndefinedHelper extends U
        ? [Exclude<U, UndefinedHelper>?, ..._UndefinfyTuple<Rest>]
        : [U, ..._UndefinfyTuple<Rest>]
    : T;

export type _Parts<
  T extends readonly unknown[],
  R = _Requirify<T>,
> = R extends readonly [...infer Rest, unknown]
  ? _Parts<Rest> | _UndefinfyTuple<R>
  : T;

/**
 * Produces all ordered prefix parts of a readonly tuple `T`.
 *
 * @example
 * Parts<readonly [1, 2, 3]>
 * // => readonly [1] | readonly [1, 2] | readonly [1, 2, 3]
 */
export type Parts<T extends readonly unknown[]> = Readonly<
  Exclude<_Parts<T>, [] | readonly []>
>;

/**
 * Given a full readonly tuple `T1` and one of its prefixes `T2`,
 * produces the remaining ordered suffix.
 *
 * @example
 * Diff<readonly [1, 2, 3], readonly [1]>
 * // => readonly [2, 3]
 *
 * Diff<readonly [1, 2, 3], readonly []>
 * // => readonly [1, 2, 3]
 *
 * Diff<[1, 2, 3], [1, 2, 3]>
 * // => readonly []
 */
export type Diff<
  T1 extends readonly unknown[],
  T2 extends Parts<T1>,
> = T1 extends readonly [...T2, ...infer Rest] ? Readonly<Rest> : T1;

export type Identity_F = <T>(x: T) => T;

export type PartialCall_F = <
  const F extends Fn,
  const T extends Parts<Parameters<F>> = Parts<Parameters<F>>,
  const U extends Diff<Parameters<F>, T> = Diff<Parameters<F>, T>,
>(
  f: F,
  ...headArgs: T
) => (...tailArgs: U) => ReturnType<F>;

export type Bs = v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>;
export type Config<T extends Bs = Bs> = v.Config<v.InferIssue<T>>;

export type SyncFn<T extends Bs = Bs> = (
  out: v.InferInput<T>,
  config?: Config<T>,
) => v.InferOutput<T>;

export type SafeFn<T extends Bs = Bs> = (
  out: unknown,
  config?: Config<T>,
) => v.SafeParseResult<T>;

export type StrictFn<T extends Bs = Bs> = (
  out: unknown,
  config?: Config<T>,
) => v.InferOutput<T>;

export type TupleFn<T extends Bs = Bs> = {
  <const U extends readonly v.InferInput<T>[]>(
    ...inputs: U
  ): TupleOf<v.InferOutput<T>, U['length']>;
  readonly withConfig: <const U extends readonly v.InferInput<T>[]>(
    config: Config<T>,
    ...inputs: U
  ) => TupleOf<v.InferOutput<T>, U['length']>;
};

export type AsyncFn<T extends Bs = Bs> = (
  out: v.InferInput<T>,
  config?: Config<T>,
) => Promise<v.InferOutput<T>>;

export type AsyncSafeFn<T extends Bs = Bs> = (
  out: unknown,
  config?: Config<T>,
) => Promise<v.SafeParseResult<T>>;

export type AsyncStrictFn<T extends Bs = Bs> = (
  out: unknown,
  config?: Config<T>,
) => Promise<v.InferOutput<T>>;

export type AsyncTupleFn<T extends Bs = Bs> = {
  <const U extends readonly v.InferInput<T>[]>(
    ...inputs: U
  ): TupleOf<Promise<v.InferOutput<T>>, U['length']>;
  withConfig: <const U extends readonly v.InferInput<T>[]>(
    config: Config<T>,
    ...inputs: U
  ) => TupleOf<Promise<v.InferOutput<T>>, U['length']>;
};
