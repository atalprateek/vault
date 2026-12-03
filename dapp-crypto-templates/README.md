# DApp crypto templates

Three standalone, mobile-first crypto staking DApp front ends. Each design has its own HTML pages, CSS, and JavaScript. Open `dashboard.html` inside a wallet’s DApp browser or other embedded webview.

## Designs

- **01 Orbit** (`01-orbit/`): deep violet night palette, soft orbital glow, rounded staking cards.
- **02 Tide** (`02-tide/`): light sand and teal, calm typography, spacious portfolio surfaces.
- **03 Pulse** (`03-pulse/`): dark evergreen with bright mint, compact protocol console.

## Pages in each template

Overview, wallet login, email login, register, stake, staking history, reward history, withdrawals, and settings.

The wallet login detects an injected `window.ethereum` provider and requests accounts through its standard request interface. If the page is opened outside an injected DApp browser, it shows an in-page hint. No QR flow, popup, or external wallet redirect is used. All staking, reward, and withdrawal data is sample content; transaction forms are front-end demonstrations and are not connected to a contract. Bootstrap 5 and typefaces load from CDNs.

System.Collections.Hashtable.line
