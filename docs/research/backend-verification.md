# Backend and payment verification

Checked 2026-12-23 using live Firecrawl retrieval of official vendor pages. Prices and quotas can change. Pricing pages may default to US pricing.

| Entry | Findings |
| --- | --- |
| Supabase | [Pricing](https://supabase.com/pricing) confirms 50,000 monthly active users, 1 GB file storage, 5 GB egress and pausing after one week of inactivity. Pro starts at $25/month, with usage charges possible. The page also lists 5 GB cached egress separately. The catalog's 500 MB database and two active project limits were not independently confirmed in the retrieved pricing text; verify before relying on them. |
| Firebase | [Pricing](https://firebase.google.com/pricing) confirms Spark needs no payment method, Blaze is pay-as-you-go and App Hosting and phone authentication require billing. [Firestore quotas](https://firebase.google.com/docs/firestore/quotas) lists 1 GiB storage, 50,000 reads/day, 20,000 writes/day, 20,000 deletes/day and 10 GiB outbound transfer/month for free quota. Quotas and billing exceptions vary by feature. |
| Stripe | [Pricing](https://stripe.com/pricing) displays 2.9% + $0.30 per successful domestic card transaction on the US page. Other methods and regions differ. Original processing and currency conversion fees are not returned on refunds. [Testing](https://docs.stripe.com/testing) and [webhooks](https://docs.stripe.com/webhooks) are integration references; their details were not independently verified in this pricing check. |

The catalog's general descriptions align with the pricing pages. Add the US card example and separate cached egress allowance if more concrete estimates are useful. Confirm regional rates and usage-based add-ons before launch.
