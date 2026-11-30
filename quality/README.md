# Quality gates

Every rule here is mechanical: a lint rule, a type check, a script over the code or over git
history. Nothing depends on someone (or some model) remembering to look. All of it runs in CI
on every pull request (`.github/workflows/quality.yml`) and locally with `npm run quality`.

## What catches what

| Smell or principle                                 | Check                                                                                                                    | Fails when                                                                                                                                          |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Long Function, complex code                        | ESLint `complexity`, `max-depth`, `max-lines-per-function`, `max-statements`, `sonarjs/cognitive-complexity`             | cyclomatic complexity > 7, nesting > 2, > 40 lines, > 15 statements, cognitive complexity > 10                                                      |
| Long Parameter List                                | `@typescript-eslint/max-params`                                                                                          | more than 3 parameters                                                                                                                              |
| Large Module                                       | `max-lines`, `quality/max-exports`, `import-x/max-dependencies`                                                          | > 250 lines, > 5 exported values, > 7 imports                                                                                                       |
| Duplicated Code                                    | `jscpd` (`.jscpd.json`), `sonarjs/no-identical-functions`, `sonarjs/no-duplicate-string`                                 | > 2% duplication, identical functions, a literal repeated 3 times                                                                                   |
| Switch Statements, Repeated Switches (open/closed) | `sonarjs/max-switch-cases`, `@typescript-eslint/switch-exhaustiveness-check`, `quality/structure/repeated-switches.ts`   | > 5 cases, a missed case, the same literal union branched on in two places                                                                          |
| Mysterious Name                                    | `no-restricted-syntax` (vague names), `id-length`, `quality/verb-first-function`, `@typescript-eslint/naming-convention` | `data`, `info`, `util`…; names under 3 characters; functions not starting with a verb; booleans without is/has/can/should                           |
| Mutable Data, Global Data                          | `eslint-plugin-functional`: `immutable-data`, `no-let`, `no-loop-statements`                                             | any mutation, `let` or loop statement                                                                                                               |
| Feature Envy                                       | `quality/feature-envy`                                                                                                   | a function reads 4+ members of one imported project object                                                                                          |
| Message Chains                                     | `quality/message-chain`                                                                                                  | more than 2 hops (`a.b.c.d`); collection and string methods don't count                                                                             |
| Middle Man                                         | `quality/middle-man`                                                                                                     | a named function only passes its arguments on                                                                                                       |
| Data Clumps                                        | `quality/structure/data-clumps.ts`                                                                                       | the same 3+ typed fields or parameters appear in two places                                                                                         |
| Primitive Obsession                                | `quality/primitive-obsession`                                                                                            | an id, URL, href, slug or email typed as plain `string`                                                                                             |
| Dead Code, Speculative Generality                  | `knip`, TypeScript `noUnused*`, `sonarjs/no-commented-code`                                                              | unused files, exports, dependencies, locals or commented-out code                                                                                   |
| Shotgun Surgery                                    | `quality/history/change-coupling.ts`                                                                                     | two files in different modules change together in 5+ commits and 60%+ of the time; one change edits existing files in more than 3 `src/lib` modules |
| Single responsibility                              | `max-lines`, `quality/max-exports`, `import-x/max-dependencies`                                                          | the limits above                                                                                                                                    |
| Liskov substitution, Refused Bequest               | `functional/no-classes`, `functional/no-this-expressions`, `method-signature-style: property`                            | any class; method parameters are checked strictly by TypeScript                                                                                     |
| Interface segregation                              | `no-restricted-syntax` (shape size), `quality/structure/interface-usage.ts`                                              | interfaces or object types over 7 members; a function using under half of a declared parameter type                                                 |
| Dependency inversion                               | `import-x/no-restricted-paths`, `no-restricted-imports` in `src/lib`, `import-x/no-cycle`                                | lib imports views, content or Astro; content imports views; any cycle                                                                               |
| Type safety                                        | `typescript-eslint` strict, `consistent-type-assertions: never`, `ban-ts-comment`, strictest `tsconfig`                  | any `any`, `as` cast, `!`, `@ts-*` comment                                                                                                          |

## Voice

`quality/scripts/voice.ts` checks every Markdown text under `src/content` and the English site
copy against the error-level bans from Omar's voice list: AI vocabulary, crutch phrases, hooks,
em and en dashes, exclamation marks and names of private projects.

## Exceptions

`eslint-disable` comments are switched off (`noInlineConfig`). The only way to relax a rule is an
entry with a reason in [exceptions.json](exceptions.json), which Omar reviews.

## The checks check themselves

Each custom rule and script has tests with code it must flag and code it must allow
(`*.test.ts` next to it). If a detector stops catching its bad sample, `npm test` fails.
