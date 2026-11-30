import { featureEnvy } from "./feature-envy.ts";
import { ruleTester } from "./rule-tester.ts";

ruleTester.run("feature-envy", featureEnvy, {
  valid: [
    "import { order } from './order';\nconst describeOrder = () => `${order.id} ${order.total} ${order.status}`;",
    "import * as path from 'node:path';\nconst resolveAll = () => [path.join, path.resolve, path.dirname, path.basename];",
    "const describe = (order) => `${order.id} ${order.total} ${order.status} ${order.currency}`;",
    "import { order } from './order';\nconst sum = () => order.total + order.total + order.total + order.total;",
  ],
  invalid: [
    {
      code: "import { order } from './order';\nconst describeOrder = () => `${order.id} ${order.total} ${order.status} ${order.currency}`;",
      errors: [{ messageId: "envy" }],
    },
    {
      code: "import { order } from '../order';\nfunction describeOrder() { return [order.id, order.total, order.status, order.currency]; }",
      errors: [{ messageId: "envy" }],
    },
  ],
});
