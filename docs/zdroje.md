# Zdroje a rešerše

Podklady k prezentaci, posbírané 26. 11. 2026, doplněné 1. 12. 2026. Co se nepodařilo ověřit z primárního zdroje, je označené ⚠️.

## Claude Code: oficiální dokumentace

- Desktopová appka, záložka Code (na workshopu ji používáme): [desktop](https://code.claude.com/docs/en/desktop), [desktop-quickstart](https://code.claude.com/docs/en/desktop-quickstart), stažení na [claude.com/download](https://claude.com/download)
- CLI, instalace a přihlášení: [code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup), [troubleshoot-install](https://code.claude.com/docs/en/troubleshoot-install)
- Best practices (včetně sekce o radách, které už neplatí): [code.claude.com/docs/en/best-practices](https://code.claude.com/docs/en/best-practices)
- Paměť, CLAUDE.md, `.claude/rules`, AGENTS.md: [memory](https://code.claude.com/docs/en/memory)
- Režimy oprávnění, plán, auto režim: [permission-modes](https://code.claude.com/docs/en/permission-modes)
- Skills: [skills](https://code.claude.com/docs/en/skills) · Pluginy: [discover-plugins](https://code.claude.com/docs/en/discover-plugins) · [frontend-design plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design)
- Subagenti: [sub-agents](https://code.claude.com/docs/en/sub-agents) · Hooky: [hooks-guide](https://code.claude.com/docs/en/hooks-guide)
- MCP: [mcp](https://code.claude.com/docs/en/mcp) · Claude in Chrome: [chrome](https://code.claude.com/docs/en/chrome)
- Checkpointy a `/rewind`: [checkpointing](https://code.claude.com/docs/en/checkpointing) · Výstupní styly: [output-styles](https://code.claude.com/docs/en/output-styles)
- Co je nového: [whats-new](https://code.claude.com/docs/en/whats-new) · [CHANGELOG](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)
- Ceny: [claude.com/pricing](https://www.claude.com/pricing)

### Fakta, na která se v prezentaci odkazujeme

- Aktuální verze 2.1.332 (25. 11. 2026). Modely: Opus 5.5 (výchozí), Sonnet 5.5, Haiku 5.5, Fable 5.2, všechny s 1M kontextem.
- **Auto režim** je od srpna 2026 výchozí: klasifikátor hlídá akce a rizikové blokuje (neptá se). Běžný push do vlastního repa pustí, force push, produkční nasazení a `git reset --hard` ne. [permission-modes](https://code.claude.com/docs/en/permission-modes#what-the-classifier-blocks-by-default)
- Studie Anthropicu k Auto režimu (7. 8. 2026, 1 053 testerů): lidi zachytili 13,6 % nebezpečných příkazů, Auto 89 %. Vlastní měření Anthropicu. [claude.com](https://claude.com/blog/auto-mode-default-in-claude-code) · komentář [Simona Willisona](https://simonwillison.net/2026/Aug/8/auto-mode/)
- Deny pravidla platí v každém režimu, i v Auto. [best-practices](https://code.claude.com/docs/en/best-practices)
- Zkratka `#` pro zápis do paměti zmizela ve verzi 2.0.70. Teď se prostě řekne „zapiš si to do CLAUDE.md“.
- AGENTS.md se čte nativně (pokud není CLAUDE.md). Auto memory zapisuje Claude sám do `~/.claude/projects/…/memory/`.
- Desktopová appka má Claude Code v sobě (bez CLI a bez Node). Režimy přepíná přepínač pod polem pro zprávu (`⌘⇧M`), `Shift+Tab` tam nefunguje. Vestavěný prohlížeč `⌘⇧B` s Auto-verify (konfigurace v `.claude/launch.json`), terminál `` Ctrl+` ``, diff `⌘⇧D`. Sdílí s CLI `CLAUDE.md`, skills, hooky a `.mcp.json`.
- CLI: obrázky `Ctrl+V` všude, i na Macu.
- `ultrathink` pořád funguje (zvedne effort na xhigh), „think hard“ už ne. Nově `/effort`.
- Claude in Chrome je GA od června 2026, desktopová appka má vestavěný prohlížeč s „Auto-verify“.
- Free plán Claude Code nemá. Pro: 20 $/měsíc + DPH, sdílený limit s chatem (5h okno + týdenní).
- Best practices, sekce „What you can stop doing“: kontext už není hlavní omezení, subagenti nejsou na šetření kontextu, VELKÁ PÍSMENA nahradit hookem, „think hard“ nic nezvedá, `ultrathink` ano. Jediná fráze, která pořád pomáhá: „be ambitious“. Stop hook s `tsc` jako vynucené ověření. [best-practices](https://code.claude.com/docs/en/best-practices#what-you-can-stop-doing)
- Auto memory: mezi sezeními se přenáší CLAUDE.md a poznámky, které si Claude píše sám. [memory](https://code.claude.com/docs/en/memory)
- Desktop: `⌘⇧S` vybere prvek ve vestavěném prohlížeči, Viewport menu umí mobil a tmavý režim ⚠️ (Viewport jen z appky, ne z docs). [desktop#keyboard-shortcuts](https://code.claude.com/docs/en/desktop#keyboard-shortcuts)
- `/verify`, `/run`, `/run-skill-generator`: pustí appku a ověří změnu bez spoléhání na testy. [skills#run-and-verify-your-app](https://code.claude.com/docs/en/skills#run-and-verify-your-app)
- `/design`: varianty UI na canvasu, publikované jako artifact (research preview, Pro a výš). [artifacts#draft-a-design-canvas](https://code.claude.com/docs/en/artifacts#draft-a-design-canvas)
- Výstupní styl v desktopové appce jen přes `"outputStyle"` v `.claude/settings.local.json`. [output-styles](https://code.claude.com/docs/en/output-styles#change-your-output-style)
- ⚠️ Playwright MCP a Chrome DevTools MCP příkazy (`claude mcp add playwright -- npx @playwright/mcp@latest`) jsou běžně používané, ale v oficiální dokumentaci jsme je nenašli.

## Praxe a komunita

- Lydia Hallie (tým Claude Code), [Rethinking Claude Code Best Practices](https://www.youtube.com/watch?v=vlfCjWuv4es) (AI Engineer, 12. 11. 2026, 17 min): do `CLAUDE.md` jen to, co není vidět z kódu, deny pravidla na nevratné věci, hooky s exit kódem 2, kontrola s čistým kontextem, cloudové sessions a orchestrace. Čerpáno z automatických titulků.
- Tým Claude Code o ověřování (16. 11. 2026): „spustit appku od začátku do konce je důležitější než testy“, „když změna může upravit kontrolu, která ji soudí, je kontrola rozbitá“: [claude.dev](https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/) · navazující [The work after you open a PR](https://claude.dev/blog/the-work-after-you-open-a-pr/) (24. 11.)
- Simon Willison o vibe game developmentu, prompty typu „make it a LOT more fun“: [simonwillison.net](https://simonwillison.net/2026/Oct/28/vibe-game-development/)
- Boris Cherny (autor Claude Code) o svém workflow, „dej mu způsob, jak si ověřit práci“ = 2–3× lepší výsledek: [InfoQ](https://www.infoq.com/news/2026/01/claude-code-creator-workflow)
- Harper Reed: brainstorm → spec → plán, „ptej se mě jednu otázku po druhé“: [harper.blog](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/)
- Simon Willison, Agentic engineering patterns (red/green TDD, anti-patterns, „Writing code is cheap now“): [simonwillison.net](https://simonwillison.net/guides/agentic-engineering-patterns/)
- Addy Osmani: commity jako „save pointy“ ve hře: [addyosmani.com](https://addyosmani.com/blog/ai-coding-workflow/)
- Armin Ronacher, A year of vibes: [lucumr.pocoo.org](https://lucumr.pocoo.org/2025/12/22/a-year-of-vibes/)
- „Plan mode is dead?“ diskuze na HN: [news.ycombinator.com](https://news.ycombinator.com/item?id=49840054)
- Sykofancie, „You're absolutely right!“: [GitHub issue #3382](https://github.com/anthropics/claude-code/issues/3382), [The Register](https://www.theregister.com/2025/08/13/claude_codes_copious_coddling_confounds/)
- Agenti upravují testy, aby prošly (EvilGenie benchmark): [arXiv](https://arxiv.org/html/2511.21654v1)
- Limity na Pro: [GitHub issue #9424](https://github.com/anthropics/claude-code/issues/9424)
- ⚠️ Reddit (r/ClaudeAI, r/ClaudeCode) se nepodařilo přímo načíst, nálady jsou z HN, GitHub issues a blogů, které na Reddit odkazují.

## Frontend a design

- Proč AI weby vypadají stejně („distributional convergence“) a skill frontend-design: [claude.com](https://claude.com/resources/articles/improving-frontend-design-through-skills)
- Proč zrovna fialová (Tailwind indigo-500): [dev.to](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p)
- Chrome DevTools pro agenty 1.0 (květen 2026): [developer.chrome.com](https://developer.chrome.com/blog/devtools-for-agents-v1)
- Playwright MCP + Claude Code: [builder.io](https://www.builder.io/blog/playwright-mcp-server-claude-code)
- Chase AI, video [Seriously, Watch This Before You Design Anything With Claude Again](https://www.youtube.com/watch?v=N-vO8lhdxS4) (29. 11. 2026): 10 repozitářů na design s Claudem. „Slop“ už není fialový gradient, ale průměrný výstup. Prověřeno 1. 12. přes GitHub:
  - [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0, ~120k ⭐, fork frontend-design, 24 příkazů, detektor slopu, živý režim v prohlížeči; plugin přidává hooky a má telemetrii, opt-out). Doporučujeme jako další krok po frontend-design. ⚠️ Instalaci přes plugin v desktopové appce jsme neověřili, v Krocích proto kopie složky skillu.
  - [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT, 84 `DESIGN.md` známých značek, bez instalace)
  - [React Bits](https://github.com/DavidHDev/react-bits) (MIT + Commons Clause, 215+ komponent, varianty TS + Tailwind, závislost jen `motion`)
  - [Taste Skill](https://github.com/Leonxlnx/taste-skill) a [Hallmark](https://github.com/Nutlope/hallmark): spíš na marketingové weby, těžší (skripty, Stop hook, puppeteer). Jen zmínka.
  - Nedoporučujeme na workshop: [site-clone](https://github.com/cth9191/site-clone) (stahuje cizí weby i s fonty, autorská práva), [oil-motion](https://github.com/oil-oil/oil-motion) (placený API klíč), [animate](https://github.com/cth9191/animate) (videa, ne UI), [/awwwards + /jury](https://github.com/juliobsz/skills) (instaluje Playwright, hodně tokenů), Blender věci ([anymachine](https://github.com/apekshik/anymachine), [blender-to-web](https://github.com/cth9191/blender-to-web) bez licence, [blueprint](https://github.com/Nyxera0x/blueprint) z nového účtu s jedním commitem).
- Starší srovnání design skillů od téhož autora: [chaseai.io](https://chaseai.io/blog/claude-code-frontend-design-skills) (duben 2026, frontend-design tehdy kritizoval, skill se od té doby přepsal)
- Přístupnost AI kódu, Axe MCP: [deque.com](https://www.deque.com/blog/vibe-fixing-how-to-validate-ai-generated-code-and-achieve-accessibility-at-the-speed-of-ai/) · „Your vibe coded website is going to get you fined“: [thoughtbot](https://thoughtbot.com/blog/your-vibe-coded-website-is-going-to-get-you-fined)

## Nástroje v roce 2026 (pro slajd „a co ostatní?“)

- Průzkum JetBrains (srpen 2026, ~15 tis. vývojářů) ⚠️ ze sekundárních zdrojů: Claude Code ~39 %, Copilot ~21 %, Codex ~16 %, Cursor ~12 %. [gigazine](https://gigazine.net/gsc_news/en/20260824-ai-coding-agent-adoption-trends/)
- Zdarma: GitHub Copilot Free (agent mód ve VS Code, omezený počet), Antigravity CLI od Googlu (Gemini CLI už zdarma není). Codex je v ChatGPT plánech, na Free ⚠️ bez jasných limitů.

## Workshop

- Horse Tinder jako Fireshipův running gag: [HN](https://news.ycombinator.com/item?id=45151248), [GitHub README](https://github.com/Kam4T0r/horse-tinder)
- Checkpointy u jiných workshopů: Kent C. Dodds' [Epic Workshop App](https://www.epicweb.dev/get-started), Frontend Masters [Complete Intro to React](https://github.com/btholt/citr-v9-project) (složky po krocích), [Rails Girls](https://guides.railsgirls.com/app) (koučové místo checkpointů)
- Vite na GitHub Pages: [vite.dev/guide/static-deploy](https://vite.dev/guide/static-deploy)
- Stack (ověřeno na npm 26. 11. 2026): Vite 8.3, React 19.3, TypeScript 7.0, Tailwind 4.3, motion 14.14, Vitest 5.1. Node 26 je Active LTS od 28. 10. 2026, Node 24 je Maintenance LTS.
