import type { Fn } from '#bemedev/globals/types';
import { expandFn } from '#bemedev/globals/utils/expandFn';
import type { Diff, PartialCall_F, Parts } from './types';

const __partialCall = (f: Fn, ...headArgs: any[]) => {
  return (...tailArgs: any[]) => f(...headArgs, ...tailArgs);
};

const _partialCall: PartialCall_F = __partialCall;

export const partialCall = expandFn(_partialCall, {
  /**
   * Use with caution, as it can lead to type inference issues. It's recommended to use the `typed` version instead for better type safety.
   */
  low: __partialCall,
  typed: _partialCall,

  /**
   * Use with caution, as it can lead to type inference issues. It's recommended to use the `typed` version instead for better type safety.
   *
   * This version is more flexible but less type-safe, as it doesn't enforce the types of the head and tail arguments. Use it when you need to partially apply a function without strict type constraints.
   *
   * Example usage:
   * ```ts
   * const add = (a: number, b: number) => a + b;
   * const add5 = partialCall.build(add, 5);
   * console.log(add5(10)); // Output: 15
   *
   * ```
   *
   */
  build: <
    const F extends Fn,
    const T extends Parts<Parameters<F>> = Parts<Parameters<F>>,
    const U extends Diff<Parameters<F>, T> = Diff<Parameters<F>, T>,
  >(
    f: F,
    ...headArgs: T
  ) => {
    const out = <
      const T extends Fn<[...U], ReturnType<F>> = Fn<
        [...U],
        ReturnType<F>
      >,
    >(
      ...tailArgs: Parameters<T>
    ) => {
      const head: any = headArgs ?? [];
      return f(...head, ...tailArgs) as ReturnType<T>;
    };

    return out;
  },
});
