# £20k ISA & LISA Allowance

A static, offline-first planner for the UK £20,000 annual ISA allowance across **Cash ISA**, **Stocks & Shares ISA**, and **Lifetime ISA (LISA)** (£4,000 cap, +25% government bonus, £450,000 first-home price check) with a live **5 April** tax-year countdown.

- **Live site**: https://peterkuo.github.io/uk-isa-split/
- **Public directory**: https://peterkuo.github.io/webApps/
- **Region scope**: United Kingdom (`GB` — HMRC ISA & Lifetime ISA rules)

## Features

- **£20,000 annual ISA split**: Adjust LISA (0–£4,000), Cash ISA (0–£20,000), and Stocks & Shares ISA (0–£20,000) via sliders or direct pound inputs, with instant proportional bar feedback and one-tap fill/trim helpers.
- **LISA +25% bonus & £450k home cap check**: Calculates the 25% government bonus (up to £1,000/year, outside the £20,000 contribution cap) and checks whether a target first-home price sits within the £450,000 LISA cap (showing the 25% withdrawal charge impact if exceeded).
- **5 April tax-year countdown**: Automatically identifies the active UK tax year (6 April – 5 April) and shows days remaining plus an estimated monthly/weekly contribution pace.
- **Shareable & undoable**: Share or copy a clean summary with a parameterised hash link, and undo accidental resets from a non-blocking toast.

## Privacy & disclaimer

- **100% local calculation**: All figures stay in your browser (`localStorage`). Nothing is uploaded or sent to any server.
- **Disclaimer**: For local estimation only — **not** formal legal, tax, or regulated financial advice. Rules reflect UK HMRC 2026/27 ISA guidance (6 April 2026 – 5 April 2027). Always confirm eligibility and provider terms on GOV.UK.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/uk-isa-split/`. The request uses a fixed title and a random cache buster, and excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for updates on open or reload. Installed home-screen apps use **? → Check for updates and install**. To keep a standalone snapshot, press `Ctrl+S` / `⌘S` or use **? → Download offline HTML**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/state-test.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
