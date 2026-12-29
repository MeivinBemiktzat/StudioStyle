# StudioStyle

Themes, layout control and first-class Hebrew/RTL for Google AI Studio, as a Tampermonkey userscript or a Chrome extension.

**[Install the userscript](https://raw.githubusercontent.com/MeivinBemiktzat/StudioStyle/HEAD/dist/studiostyle.user.js)** · **[Download the Chrome extension](https://raw.githubusercontent.com/MeivinBemiktzat/StudioStyle/HEAD/dist/studiostyle-chrome.zip)** · [עברית](README.md)

![Settings window](docs/settings-en.png)

Pictures show a demo page that uses the site's own stylesheets.

## Install

Pick one edition. Settings are the same, and exported files work in both.

**Userscript (updates itself).** Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome or Edge, open its details on the extensions page and turn on *Allow User Scripts* (*Developer mode* in older versions). Open the install link above, press *Install*, and reload AI Studio.

**Chrome extension.** Download the ZIP and extract it to a folder you will keep. Open `chrome://extensions`, turn on *Developer mode*, choose *Load unpacked*, and select the extracted `StudioStyle` folder. Reload AI Studio.

## Updates

Tampermonkey updates the script by itself. Chrome does not update unpacked extensions, so the extension checks once a day and shows a link when a new version is out. Extract it over the same folder and press reload on `chrome://extensions`; settings are kept. With Git, load `dist/chrome` from a clone and use `git pull`.

## Use

Open the window from the tab at the edge of the page, the extension icon, or `Alt+Shift+S`. `Alt+Shift+P` switches profile and `Alt+Shift+F` toggles focus mode. To switch the window to English, use the button at its bottom edge.

## Privacy

Settings stay in your browser and no conversation content is sent anywhere. Outside requests are limited to Google Fonts and a version check on GitHub.

## Development

```bash
npm install
npm run build            # writes dist/
npm test                 # unit tests
npm run test:browser     # both editions in Chromium; needs Playwright
npm run check:upstream   # do the selectors and tokens we use still exist in AI Studio?
```

- `src/core`: settings, themes, CSS generation, direction detection, storage. Shared by both editions.
- `src/ui`: the settings window. `src/entry`: thin start-up files for each edition.
- `src/core/site.js` holds every AI Studio selector. When the site changes, start there.
- Browser tests use a stand-in page built from the site's published stylesheets, downloaded at test time, plus the public welcome page.

To release: raise `version` in `package.json`, run the build and commit `dist/`. The ZIP can be submitted to the Chrome Web Store as is.

[MIT license](LICENSE). Independent project, not affiliated with Google.
