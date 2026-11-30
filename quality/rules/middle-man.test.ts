import { middleMan } from "./middle-man.ts";
import { ruleTester } from "./rule-tester.ts";

ruleTester.run("middle-man", middleMan, {
  valid: [
    "const loadLater = () => load();",
    "const formatPrice = (amount) => format(amount, 'EUR');",
    "const formatPrice = (amount, currency) => format(currency, amount);",
    "const total = (order) => sum(order.lines);",
    "function render(page) { log(page); return draw(page); }",
    "orders.map((order) => format(order));",
    "const isSlug = (candidate: string): candidate is Slug => SLUG.test(candidate);",
  ],
  invalid: [
    {
      code: "const formatPrice = (amount) => format(amount);",
      errors: [{ messageId: "middleMan" }],
    },
    {
      code: "function save(order, user) { return store.save(order, user); }",
      errors: [{ messageId: "middleMan" }],
    },
    { code: "const run = function (job) { execute(job); };", errors: [{ messageId: "middleMan" }] },
  ],
});
