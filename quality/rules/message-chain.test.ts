import { messageChain } from "./message-chain.ts";
import { ruleTester } from "./rule-tester.ts";

ruleTester.run("message-chain", messageChain, {
  valid: [
    "order.customer.name;",
    "import.meta.env.BASE_URL;",
    "order.lines.map((line) => line.price).filter(Boolean).join(',');",
    "order.customer.tags.length;",
    "rows[0].cells[1].text;",
  ],
  invalid: [
    { code: "order.customer.address.city;", errors: [{ messageId: "chain" }] },
    { code: "getOrder().customer.address.city;", errors: [{ messageId: "chain" }] },
    { code: "order.customer().address().city();", errors: [{ messageId: "chain" }] },
    { code: "order.customer.address.city.name;", errors: [{ messageId: "chain" }] },
  ],
});
