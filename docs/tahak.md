# Tahák: Claude Code

Ověřeno v desktopové appce Claude a Claude Code 2.1 (listopad 2026). Celá dokumentace: [code.claude.com/docs](https://code.claude.com/docs).

## Desktopová appka: záložka Code

| | |
|---|---|
| **přepínač režimů** pod polem pro zprávu (`⌘⇧M` na Macu) | Manual → Accept edits → Plan → Auto. Běžně **Auto**, na větší věci nejdřív **Plan** |
| `Esc` / tlačítko stop | zastaví Clauda (klidně hned, jak vidíš, že jde špatným směrem) |
| `⌘N` / `Ctrl+N` | nová session: čistá hlava pro nový úkol |
| `@` | přiloží soubor: `@src/App.tsx` |
| **+** nebo přetažení | přiloží obrázek nebo soubor (skicu, screenshot chyby) |
| `⌘⇧B` / `Ctrl+Shift+B` | vestavěný prohlížeč: Claude v něm pouští appku, kliká a dělá screenshoty |
| `⌘⇧S` / `Ctrl+Shift+S` | ukaž prstem: klikni na prvek v prohlížeči a napiš, co s ním |
| `` Ctrl+` `` | terminál v appce, otevře se ve složce projektu |
| `⌘⇧D` | diff: co přesně Claude změnil, k řádkům jdou psát komentáře |
| `⌘;` | vedlejší chat: rychlá otázka bokem, nezanese se do hlavní konverzace |
| **+** → **Plugins** → **Manage plugins** | doplňky: na stránce, která se otevře, vyhledej např. `frontend-design` |

## Příkazy

Napiš `/` a appka ukáže, co jde použít (vestavěné příkazy i tvoje skills).

| | |
|---|---|
| `/init` | napíše `CLAUDE.md` pro tvůj projekt |
| `/compact` | shrne dlouhou konverzaci (s 1M kontextem potřeba málokdy, radši nová session) |
| `/context` | co všechno teď Claude „drží v hlavě“ |
| `/model` | výběr modelu (v appce ho máš i pod polem pro zprávu) |
| `/doctor prompt-audit` | najde zastaralé nebo protichůdné pokyny v `CLAUDE.md` a skills |
| `/code-review` | kontrola změn čerstvýma očima (hledá chyby) |
| `/simplify` | úklid po featuře: duplicity, zbytečná složitost |
| `/verify` | pustí appku a proklikne ji, jestli změna opravdu funguje |
| `/design …` | nakreslí varianty UI vedle sebe do artifactu (stránka na claude.ai) ještě před kódem |
| `/novy-kun …` | tvůj vlastní skill (tenhle přidá koně) |
| `/resume` | převezme konverzaci z terminálového `claude` (ty z appky najdeš v levém panelu) |

> **Radši terminál?** Všechno funguje i v CLI (`claude`). Rozdíly: režimy přepíná `Shift+Tab`, nový úkol `/clear`,
> obrázky `Ctrl+V` (i na Macu), vrácení v čase `Esc Esc`, prohlížeč přes rozšíření Claude in Chrome (`claude --chrome`).

## Soubory, kterými Clauda učíš

| | |
|---|---|
| `CLAUDE.md` | paměť projektu: příkazy, pravidla, záludnosti. Načte se vždy, tak ho drž krátký |
| `CLAUDE.local.md` | tvoje osobní poznámky k projektu (necommituje se) |
| `~/.claude/CLAUDE.md` | tvoje pravidla pro všechny projekty |
| `.claude/rules/*.md` | pravidla jen pro určité soubory (`paths:` ve frontmatteru) |
| `.claude/skills/<jméno>/SKILL.md` | **skill**: návod na opakovaný úkol, načte se, až když je potřeba. Spustíš ho `/jméno` |
| `.claude/agents/<jméno>.md` | **subagent**: pomocník s vlastním kontextem a nástroji (např. jen čte) |
| `.claude/settings.json` | **deny pravidla** (co Claude nesmí nikdy) a **hooky** (co běží vždy, např. Prettier po každé úpravě) |
| `.claude/hooks/` | skripty, které hooky spouští. Samy se nespustí, hook musí být zapsaný v `settings.json` |
| `.claude/launch.json` | jak se appka spouští ve vestavěném prohlížeči (vytvoří si ho Claude sám) |
| `.mcp.json` | **MCP servery**: nové nástroje pro Clauda (databáze, Figma, dokumentace…) |

`AGENTS.md` Claude taky přečte. Když máš oba soubory, napiš do `CLAUDE.md` řádek `@AGENTS.md`.

Stop hook, který Clauda nepustí, dokud neprojdou typy (do `.claude/settings.json`, ať ho upraví Claude):

```json
{ "hooks": { "Stop": [{ "hooks": [{ "type": "command", "command": "npx tsc -b 1>&2 || exit 2" }] }] } }
```

Deny pravidlo, které platí v každém režimu, i v Auto (zablokuje i `cat .env`, ale ne skript, který si soubor otevře sám):

```json
{ "permissions": { "deny": ["Read(./.env)", "Read(./.env.local)"] } }
```

**Kdy to má být pravidlo?** Když to Claude jednou pokazí, dá se to vrátit? Ano: nech to na něm. Ne: deny nebo hook.
Když v `CLAUDE.md` začneš psát VELKÝMI PÍSMENY, je to znamení, že to pravidlo patří do hooku.

### Design: skills a podklady z komunity

| | |
|---|---|
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) | oficiální plugin proti „AI vzhledu“ (**+** → **Plugins** → **Manage plugins** → vyhledat) |
| [Impeccable](https://github.com/pbakaus/impeccable) | `/impeccable critique`, `polish`, `bolder`…: kritika a vylepšení hotového UI |
| [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | design systémy známých značek jako jeden `DESIGN.md` |
| [React Bits](https://reactbits.dev) | 200+ animovaných komponent (React, Tailwind, motion). Licence MIT + Commons Clause |

Skill z internetu je cizí návod a často i kód. Než ho nainstaluješ, koukni, co dělá.

## 10 návyků, které dělají rozdíl

1. **Dej mu způsob, jak si ověřit práci.** Testy, build, linter, screenshot. Je to nejdůležitější tip ze všech.
2. **Chtěj důkaz, ne „hotovo“.** „Ukaž mi výstup testů.“ „Ukaž screenshot.“
3. **Plán před kódem.** U čehokoliv většího napřed plán, ten si přečti a oprav.
4. **Ať se tě vyptá.** „Polož mi najednou nejvýš 5 otázek, které nejvíc ovlivní výsledek. Ke každé napiš, co bys zvolil ty.“ Máš jen mlhavý nápad? Ať se ptá po jedné.
5. **Buď konkrétní.** Kde to je, co se děje a jak poznáš, že je hotovo. Přidej screenshot nebo skicu. A když chceš víc než minimum, řekni „be ambitious“.
6. **Nový úkol = nová session.** Dvakrát neúspěšná oprava? Taky nová session a lepší zadání.
7. **Nauč ho svůj projekt.** Co z kódu nevyčte, patří do `CLAUDE.md`. Opravuješ stejnou věc podruhé? Taky tam.
8. **Git je záchranná síť.** Malé commity po každém fungujícím kroku.
9. **Zelené testy nestačí.** Mrkni na diff testů, jestli je Claude jen neohnul, a appku si proklikej.
10. **Co se opakuje, z toho udělej skill. Co musí platit vždy, z toho hook.**

## Když něco nejde

| | |
|---|---|
| Záložka Code nejde otevřít | jsi přihlášená účtem s plánem Pro (nebo vyšším)? |
| Claude se točí v kruhu | `Esc`, nová session, nové zadání s tím, co už víš |
| Rozbil něco, co fungovalo | podívej se do diffu (`⌘⇧D`), pak „vrať tyhle změny“, nebo v terminálu `git restore .` |
| Auto režim něco zablokoval | napiš přesně, co povoluješ (akci i cíl), nebo přepni na Manual a schval to |
| Došel limit | `/model` a menší model na jednoduché věci |
| Ztratila ses ve workshopu | [Dožeň nás checkpointem](kroky.md#zasekla-ses-dožeň-nás) |
