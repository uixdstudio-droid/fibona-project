import raw from './tokens.json'

type DeepReadonly<T> = {
  readonly [K in keyof T]: DeepReadonly<T[K]>
}

export const tokens: DeepReadonly<typeof raw> = raw

export type Tokens = typeof tokens
