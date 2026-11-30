import { primitiveObsession } from "./primitive-obsession.ts";
import { ruleTester } from "./rule-tester.ts";

ruleTester.run("primitive-obsession", primitiveObsession, {
  valid: [
    "const open = (pageUrl: AbsoluteUrl) => pageUrl;",
    "const greet = (name: string) => name;",
    "interface Link { readonly href: SitePath; readonly label: string }",
  ],
  invalid: [
    { code: "const open = (pageUrl: string) => pageUrl;", errors: [{ messageId: "primitive" }] },
    { code: "interface Link { readonly href: string }", errors: [{ messageId: "primitive" }] },
    { code: "function find(id: string) { return id; }", errors: [{ messageId: "primitive" }] },
    { code: "type Person = { email: string };", errors: [{ messageId: "primitive" }] },
  ],
});
