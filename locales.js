'use strict';

const messages = {
  "en": {
    "name": "English (UK)",
    "appTitle": "£20k ISA & LISA Allowance",
    "appShort": "£20k ISA & LISA",
    "regionTag": "UK · Tax Year",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "language": "Region & Language",
    "auto": "Automatic (UK English)",
    "help": "Help & Rules",
    "close": "Close",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "clear": "Reset",
    "share": "Share split",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "helpRulesTitle": "UK ISA & LISA Rules",
    "helpRulesBody1": "The UK adult ISA allowance is £20,000 per tax year (6 April to 5 April). This cap is shared across Cash ISA, Stocks & Shares ISA, Lifetime ISA (LISA), and Innovative Finance ISA.",
    "helpRulesBody2": "A Lifetime ISA has a £4,000 annual sub-limit within your £20,000 total. The government adds a 25% bonus (up to £1,000/year), which does not consume your £20,000 allowance.",
    "helpRulesBody3": "To buy your first home with a LISA bonus-free of penalty, the property must cost £450,000 or less and the LISA must be open for at least 12 months. Unauthorised withdrawals before age 60 incur a 25% charge (recovering the bonus plus 6.25% of your contribution).",
    "helpInstallTitle": "Offline & Install",
    "helpPrivacyTitle": "Privacy & Disclaimer",
    "helpPrivacyBody": "100% local in your browser — your figures never leave your device. For local estimation only, not formal legal, tax, or regulated financial advice. Rules based on HMRC 2026/27 ISA guidance (6 April 2026 – 5 April 2027).",
    "shareApp": "Share this app"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (base === 'en') return 'en';
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
