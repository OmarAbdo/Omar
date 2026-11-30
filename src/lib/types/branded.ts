declare const brand: unique symbol;

/** A primitive that has been checked once at the edge and carries that fact in its type. */
export type Branded<Base, Name extends string> = Base & { readonly [brand]: Name };
