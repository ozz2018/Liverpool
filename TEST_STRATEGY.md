```markdown
# Test Strategy & Engineering Trade-offs

## 1. What NOT to Automate & Why
- **Payment Gateway & Real Transactions:** Credit card validation and tokenization should be covered via sandbox APIs or mock components. Automating real transactions causes fraud flags, financial cost, and third-party dependencies.
- **Third-Party Banners/Popups:** Dynamic marketing popups are non-deterministic. Automating UI checks for temporary promotions creates high maintenance overhead without validating core business logic.
- **Third-Party Analytics:** Tags like Google Analytics or Adobe Experience Manager should be tested via unit/integration network assertions, not UI tests.

## 2. Handling CAPTCHA in Test Suites
- **Test Environment Bypass:** Request a dedicated QA/Staging environment where CAPTCHA is disabled, or configure a bypass header (e.g., `X-QA-Bypass-Captcha: true`).
- **API Acknowledgment:** Inject valid session tokens/cookies directly into the browser context using API setup scripts prior to UI execution.
- **Mocking:** Intercept the CAPTCHA script request and mock a successful response status in non-production runs.
- **Never Use Manual Solvers:** Do not use third-party CAPTCHA solver services in automated CI pipelines; they add latency, costs, and flakiness.

## 3. Flakiness Risks & Mitigation Applied
| Risk Factor | Mitigation Applied in Framework |
| :--- | :--- |
| **Dynamic DOM Loading / Rendering** | Utilized Playwright's auto-waiting and explicit web-first assertions (`toBeVisible`) instead of hardcoded sleeps. |
| **Price & Product Availability Shifts** | Decoupled exact price match assertions; used numeric parsing and regex range matching. |
| **Network Latency / Slow API Responses** | Implemented `SearchInterceptor` with async promise listening before UI action triggers. |
| **Anti-Bot Blocking** | Configured custom `User-Agent` and `Accept-Language` headers in `playwright.config.js`. |

## 4. Scaling to 50+ Test Suites in CI Pipeline
- **Sharding & Parallelization:** Implement Playwright Test Sharding (`--shard=x/y`) across multiple GitHub Actions runner nodes to reduce execution time.
- **Smart Test Selection:** Trigger regression suites based on changed path files (e.g., using `dorny/paths-filter`).
- **Mocking External APIs:** Replace live third-party network dependencies with mock responses for routine PR checks, running live E2E nightly.
- **Flaky Test Management:** Isolate flaky tests using retry limits and automatic quarantine boards.
```