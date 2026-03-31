import type { Fn } from '#bemedev/globals/types';
import type { parse, NumberSchema } from 'valibot';

import { Bs, Config, Diff, Parts } from './types';

type Pa1 = Parts<[1, 2, 3]>;
expectTypeOf<Pa1>().toEqualTypeOf<
  readonly [1, 2, 3] | readonly [1, 2] | readonly [1]
>();

type Pa2 = Parts<readonly [1, 2, 3]>;
expectTypeOf<Pa2>().toEqualTypeOf<
  readonly [1, 2, 3] | readonly [1, 2] | readonly [1]
>();

type Pa3 = Parts<readonly [1, 2, 3, 'a', true, { a: 1 }]>;
expectTypeOf<Pa3>().toEqualTypeOf<
  | readonly [1]
  | readonly [1, 2]
  | readonly [1, 2, 3]
  | readonly [
      1,
      2,
      3,
      'a',
      true,
      {
        a: 1;
      },
    ]
  | readonly [1, 2, 3, 'a']
  | readonly [1, 2, 3, 'a', true]
>();

type Fn1 = Fn<[number, string, boolean], void>;
type Pa4 = Parts<Parameters<Fn1>>;
expectTypeOf<Pa4>().toEqualTypeOf<
  | readonly [number]
  | readonly [number, string]
  | readonly [number, string, boolean]
>();

type Pa5 = Parts<Parameters<typeof parse>>;
expectTypeOf<Pa5>().toEqualTypeOf<
  | readonly [Bs]
  | readonly [Bs, unknown]
  | readonly [Bs, unknown, _?: Config]
>();

type NumS = NumberSchema<undefined>;

type Pa6 = Parts<Parameters<typeof parse<NumS>>>;
expectTypeOf<Pa6>().toEqualTypeOf<
  | readonly [NumS]
  | readonly [NumS, unknown]
  | readonly [NumS, unknown, _?: Config<NumS>]
>();

type Di1 = Diff<[1, 2, 3], [1]>;
expectTypeOf<Di1>().toEqualTypeOf<readonly [2, 3]>();

type Di2 = Diff<readonly [1, 2, 3], [1]>;
expectTypeOf<Di2>().toEqualTypeOf<readonly [2, 3]>();

type Di3 = Diff<[1, 2, 3], readonly [1, 2]>;
expectTypeOf<Di3>().toEqualTypeOf<readonly [3]>();

type Di4 = Diff<Parameters<Fn1>, [number]>;
expectTypeOf<Di4>().toEqualTypeOf<readonly [string, boolean]>();

type Di5 = Diff<[number, data: boolean | undefined], [number]>;
expectTypeOf<Di5>().toEqualTypeOf<
  readonly [data: boolean | undefined]
>();
