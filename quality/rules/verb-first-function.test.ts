import { ruleTester } from "./rule-tester.ts";
import { verbFirstFunction } from "./verb-first-function.ts";

ruleTester.run("verb-first-function", verbFirstFunction, {
  valid: [
    "function buildHead() {}",
    "const isLocale = () => true;",
    "const toSitePath = () => '/';",
    "const Hero = () => null;",
    "const labels = ['a'];",
  ],
  invalid: [
    { code: "function head() {}", errors: [{ messageId: "verb" }] },
    { code: "const localeOf = () => 'en';", errors: [{ messageId: "verb" }] },
    { code: "const total = function () { return 1; };", errors: [{ messageId: "verb" }] },
    { code: "const island = () => 1;", errors: [{ messageId: "verb" }] },
  ],
});
