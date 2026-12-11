# BYOK Meter

A dependency-free ES module for OpenAI-compatible browser clients. It wraps only the configured `/chat/completions` URL, asks for stream usage, estimates tokens when usage is missing, and refuses dispatch when the configured budget bound would be exceeded. It does not read or store provider credentials. The provider receives the original authorization header; redirects are refused.

```js
import { installMeter } from './byok-meter.js';
const meter = installMeter({
  router: () => selectedRouterBase,
  price: (model, router) => lookupVerifiedDollarsPerToken(model, router),
  cap: .05,
  onUpdate: renderBudget,
});
```

Supply **per-token ceilings**, not per-million values. The meter reserves serialized input byte count plus an allowance, multiplied by prompt pricing, plus bounded `max_tokens` multiplied by completion pricing. Reported usage reconciles completed requests, otherwise the reservation remains held, including on error. Supported deployments must verify that the router honors output limits and that the configured price ceiling covers its tokenization and all billable classes. This is a browser-side dispatch guard, not a guarantee of the provider's final invoice; provider-side spend limits remain the billing authority. No persistent cross-tab cap. Use `meter.setCap`, `snapshot` and `close` as needed. Free models are enabled only by the integrating site’s policy.

[Live example](https://daniil-kolobov-dev.github.io/true-hourly/#assistant) · run the local synthetic no-key demo by serving `demo/` from the repository root. `node --test` exercises capture, reservations and refusal without a model.
