# Lab request timeout correction

The exact error `A execução excedeu o tempo limite no n8n. Tente novamente.` originated in `app/api/labs/[slug]/route.ts`. Its `AbortSignal.timeout(8_000)` aborted the webhook before workflows taking 11–20 seconds could respond. Both execution hooks also aborted at 10 seconds, and the route exported a 15-second Vercel duration.

Request chain:

1. `app/[locale]/labs/[slug]/page.tsx` renders `LocalizedLabWorkspace`.
2. The form invokes `useLocalizedLabExecution.run` (the legacy workspace uses `useLabExecution`).
3. `lib/labs/client.ts` posts the existing JSON payload to `/api/labs/${slug}`.
4. The shared route validates the request and passes a combined cancellation/deadline signal to `labService`.
5. `lib/labs/service.ts` posts to the existing n8n webhook, with the existing secret header, `request_id` and `timestamp`, and awaits its JSON response.
6. The route and client validate the response using the existing schemas; the hook displays the returned result.

| Lab slug | Default webhook path | Service deadline | Browser deadline |
| --- | --- | --- | --- |
| lead-qualification | /webhook/portfolio-lead-qualification-v2 | 60s | 65s |
| support-triage | /webhook/portfolio-support-triage-v2 | 60s | 65s |
| automation-visualizer | /webhook/portfolio-automation-visualizer-v2 | 60s | 65s |

Existing environment variable overrides for webhook URLs are preserved. `maxDuration = 60` is a literal export so Next.js includes it in the deployment configuration. The browser has five additional seconds for transport and receiving the server response. Vercel measures total function duration; local tests do not simulate its infrastructure scheduling.

The route only labels its own expired deadline as a timeout. Request cancellation returns 499 with the existing error-object shape. An unrelated upstream AbortError before the deadline is treated as a backend failure. The proxy excludes `/api`; no other request deadline, Promise.race or Vercel configuration override exists in this repository. Remaining animation timers only control presentation and do not abort requests.

No payloads, schemas, service parsing, webhook URLs, n8n workflows, Gemini settings or Supabase code changed. UI changes only correct the displayed timeout durations.

Validation: `node --test test_labs_timeout.cjs` runs 36 deterministic regression cases through the actual hooks, client, route, service and schemas, with React state, time and outbound n8n responses simulated. It covers all three Labs, localized Portuguese/English and the legacy hook, responses after 11/20/59 seconds, timeout at 60 seconds, cancellation, the 65-second browser deadline and an unrelated upstream abort. The 20-second lead case fails against the previous code and passes after the correction. Production validation is performed separately after deployment. The project does not define a lint script or ESLint configuration.
