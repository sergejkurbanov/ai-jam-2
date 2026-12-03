import type { SlideDef } from '../deck/types'
import { AgendaSlide, DemoSlide, StartSlide, TitleSlide } from './intro'
import { ClosingSlide, OpeningSlide } from './brand'
import { AgentLoopSlide, ContextSlide, Krok0Slide, ThreeThingsSlide, TourSlide } from './concepts'
import { Blok1Slide, ClaudeMdSlide, HookSlide, InterviewSlide, Krok1aSlide, Krok1bSlide, NewColleagueSlide, PlanSlide, WhereSlide } from './blok1'
import { Blok2Slide, DesignKitSlide, EyesSlide, Krok2Slide, Krok3Slide, McpSlide, SketchSlide, SkillsSlide, SlopSlide, TasteSlide, TddSlide, VerifySlide } from './blok2'
import {
  A11ySlide, AbsolutelyRightSlide, Blok3Slide, BugHuntSlide, DebugSlide, DeploySlide, HabitsSlide, Krok6Slide,
  NextSlide, PolishSlide, SubagentsSlide, ThanksSlide, UnderusedSlide,
} from './blok3'

/** background of the React Girls template */
const BRAND_BG = '#faf5ed'

const INTRO = 'Úvod'
const B1 = 'Blok 1 · Než napíšeš první prompt'
const B2 = 'Blok 2 · Z obrázku do Reactu'
const B3 = 'Blok 3 · Ship it!'
const END = 'Závěr'

// Speaker notes in Czech. [klik] = next build step.
export const slides: SlideDef[] = [
  // ------------------------------------------------------------------ intro
  {
    id: 'opening', title: 'AI Jam #2', bare: BRAND_BG, Component: OpeningSlide,
    notes: `Svítí, než začneme a než si všichni sednou. Partner akce: Sky.`,
  },
  {
    id: 'title', title: 'Stavíme appku s Claude Code', Component: TitleSlide,
    notes: `Ahoj, jsem Sergej. Vítejte na AI jamu #2!
• Dneska za jeden večer postavíme appku od prázdného repa po nasazení.
• Kdo byl na AI jamu #1? (ruce) Tentokrát jedeme do hloubky a všichni v jednom nástroji: Claude Code.`,
  },
  {
    id: 'agenda', title: 'Program', Component: AgendaSlide, section: INTRO,
    notes: `Čtyři části a dvě pauzy. Bloky jsou stejné jako v pozvánce.
• Zdůraznit: budeme hodně prakticky, ale vždycky nejdřív krátce proč, pak teď ty.
• Na konci máte appku online a kód na GitHubu.`,
  },
  {
    id: 'demo', title: 'Tohle dnes postavíme', Component: DemoSlide, section: INTRO,
    notes: `Živá ukázka hotové appky (je to iframe, dá se klikat).
• Swipněte Báru doprava → shoda. Ukažte šipky na klávesnici.
• „Tohle je cíl. A každý krok k němu má hotovou verzi, takže se nikdo neztratí.“`,
  },
  {
    id: 'start', title: 'Začni tady', steps: 3, Component: StartSlide, section: INTRO,
    notes: `Wi-Fi: ______ / heslo: ______ (doplnit)
Ať si všichni teď otevřou web (QR). Naklonovat a otevřít projekt v appce zatím nemusí, uděláme to spolu v kroku 0.
[klik] Na webu jsou Kroky: každý prompt ke zkopírování. Kdo zaostane, dožene to podle nich. A ať se klidně ptají.
[klik] Checkpointy: kdo se ztratí, uloží si práci a skočí na krok-N. Nikdo nemusí mít „svůj“ kód. Koučové pomůžou.`,
  },
  {
    id: 'agent', title: 'Jak funguje agent', steps: 3, Component: AgentLoopSlide, section: INTRO,
    notes: `Chatbot odpoví a skončí. Agent dostane cíl a pracuje ve smyčce.
[klik] Má nástroje: čte soubory, píše, spouští příkazy, kouká do prohlížeče. Po každém kroku se podívá na výsledek a rozhodne, co dál.
[klik] Klíčová otázka: jak pozná, že je hotovo? Když mu nedáte způsob, jak to ověřit, řekne „hotovo“, když mu to bude připadat hotové.`,
  },
  {
    id: 'context', title: 'Kontext', steps: 3, Component: ContextSlide, section: INTRO,
    notes: `Claude nemá paměť mezi sezeními. Ví jen, co je v kontextovém okně.
[klik] Každý přečtený soubor a výstup příkazu se tam přidává. Okno je velké (1M tokenů), ale čím víc balastu, tím horší výsledky.
[klik] /context ukáže zaplnění. Nový úkol = nová session (⌘N), čistá hlava. Nejlevnější trik pro lepší výsledky.
(Paměť: mezi sezeními se přenáší jen CLAUDE.md a auto memory, poznámky, které si Claude píše sám. Konverzace ne.)`,
  },
  {
    id: 'three', title: 'Tři věci', steps: 3, Component: ThreeThingsSlide, section: INTRO,
    notes: `Celý večer stojí na třech věcech. [klik] Kontext: co Claude ví. [klik] Plán: co udělá. [klik] Ověření: jak pozná, že je hotovo.
Každý blok jednu z nich procvičí.`,
  },
  {
    id: 'tour', title: 'Klávesy', Component: TourSlide, section: INTRO,
    notes: `Ukázat živě v appce: přepínač režimů pod polem pro zprávu (⌘⇧M), Shift+Tab tu nefunguje. Esc zastaví.
Prohlížeč ⌘⇧B, terminál Ctrl+\`, diff ⌘⇧D. Na Windows Ctrl místo ⌘.
Jedeme v Auto, na větší věci nejdřív Plan. Kdo jede v CLI, má rozdíly v Taháku.
Proč Auto? Anthropic ho doporučuje a má čísla: ve studii (srpen 2026, 1 053 testerů) lidi zachytili asi 14 % nebezpečných příkazů, Auto 89 %. Ale asi 1 z 10 stejně prošel. Proto výsledek vždycky zkontrolujte: diff, testy, proklikat appku. Kdo chce vidět a schválit každý krok, může na Manual.
Zkontrolujte přepínač před první zprávou, appka si režim pamatuje pro každou složku.`,
  },
  {
    id: 'krok0', title: 'Krok 0: rozhlédni se', steps: 1, Component: Krok0Slide, section: INTRO,
    notes: `Pomalý rozjezd, nikam nespěchat.
Obejít sál s kouči: má každá appku Claude přihlášenou? Kdo nemá Pro, ať se přidá ke kamarádce.
Nemusí forkovat: commity zůstávají u nich, vlastní repo vznikne v kroku 6.`,
  },

  // ------------------------------------------------------------------ blok 1
  {
    id: 'b1', title: 'Blok 1', Component: Blok1Slide, section: B1,
    notes: `První blok: než napíšeš první prompt. Naučíme Clauda náš projekt.`,
  },
  {
    id: 'colleague', title: 'První den v práci', steps: 3, Component: NewColleagueSlide, section: B1,
    notes: `Nová kolegyně dostane onboarding, kouká, ptá se, učí se.
[klik] Claude každé ráno začíná od nuly. Onboarding je CLAUDE.md. Ptá se, jen když ho požádáte.
[klik] Bez vašich konvencí vezme ty nejprůměrnější z internetu. Proto kód „funguje, ale není to náš styl“.`,
  },
  {
    id: 'interview', title: 'Nech se vyzpovídat', steps: 2, Component: InterviewSlide, section: B1,
    notes: `Trik č. 1: místo dlouhého zadání ať se ptá Claude. Nejvýš 5 otázek najednou a ke každé jeho doporučení, ať vás nezavalí. Odpovídejte v bodech: „1 ano, 2 radši npm, zbytek podle tebe“. Po jedné se hodí, když máte jen mlhavý nápad a další otázka závisí na odpovědi.
[klik] Tip na doma: výsledek ať sepíše do SPEC.md, je to kontext i pro příští sezení. Dnes to neděláme, odpovědi zůstanou v konverzaci (a v režimu Plan Claude soubory projektu nemění).`,
  },
  {
    id: 'plan', title: 'Plán před kódem', steps: 2, Component: PlanSlide, section: B1,
    notes: `Explore, plan, code, commit. Prostřední krok je nejdůležitější a nejčastěji přeskakovaný.
[klik] Plan mode: Claude jen čte a navrhuje. Plán si opravdu přečtěte! Psaní kódu už drahé není, agent ho předělá za pár minut. Drahá je vaše pozornost: plán přečtete za minutu, 400 řádků ne. A špatný předpoklad je v plánu vidět, v kódu se schová.
(Na HN se letos debatovalo „plan mode is dead“, protože modely plánují samy. Princip ale platí: nejdřív se dohodnout.)`,
  },
  {
    id: 'krok1a', title: 'Krok 1a: otázky a plán', steps: 1, Component: Krok1aSlide, section: B1,
    notes: `Nejdřív ukázat živě, pak práce. Prompt je na webu v Krocích. Po odpovědích jde Claude rovnou do plánu, druhý prompt není potřeba.
Pozor na: create-vite v neprázdné složce (podklady!). V plánu musí být, že podklady/ zůstanou.
Je v plánu CLAUDE.md nebo hook? README v main je totiž u krok-1 zmiňuje. Ať si řeknou „CLAUDE.md a hook zatím vynech“.
Až má většina schválený plán, jedeme dál. Claude zakládá projekt, zatímco mluvím o CLAUDE.md a hoocích.
Říct: občas mrkněte do appky, jestli Claude nečeká na povolení (npm install). /init zatím nepouštět, přijde v 1b.`,
  },
  {
    id: 'claudemd', title: 'CLAUDE.md', steps: 3, Component: ClaudeMdSlide, section: B1,
    notes: `Co tam patří: jen to, co Claude z kódu nevyčte. Pravidla, záludnosti, co jste opravovaly dvakrát. (Příkazy z package.json si najde. /init je tam napíše a v našem checkpointu jsou taky, ničemu to nevadí.)
[klik] Co ne: popis složek (to si Claude přečte sám), dlouhé texty, VELKÁ PÍSMENA. Dnešní modely je berou moc doslova.
[klik] /init napíše první verzi. Pak ji zkraťte. /doctor prompt-audit projde CLAUDE.md a skills a řekne, co je zastaralé nebo si odporuje. Zkratka # na zápis do paměti už neexistuje, prostě řekněte „zapiš si to do CLAUDE.md“.
Všimněte si posledního pravidla: to je ověření, propojuje to s blokem 2.`,
  },
  {
    id: 'where', title: 'Kam s čím', steps: 3, Component: WhereSlide, section: B1,
    notes: `Častá otázka: jaký soubor na co. Tady je mapa. CLAUDE.md a .mcp.json leží v kořeni projektu, zbytek ve složce .claude/ (začíná tečkou, takže ji Finder schovává). Hotovou ji uvidíte ve větvi krok-6.
CLAUDE.md vždy, rules jen pro určité soubory. [klik] Skills a subagenti, až je potřeba (uvidíme v bloku 2 a 3). [klik] Hook se zapíná v settings.json. Složka .claude/hooks/ je jen zvyk, kam dát skripty: samotný soubor v ní nic nespustí. MCP = nové nástroje, servery pro projekt jsou v .mcp.json.
AGENTS.md: Claude ho čte, když nemáte CLAUDE.md, nebo ho importujte přes @AGENTS.md.`,
  },
  {
    id: 'hook', title: 'Hooky', steps: 3, Component: HookSlide, section: B1,
    notes: `CLAUDE.md je prosba, model ji většinou dodrží. Hook je zákon: spouští ho Claude Code, ne model.
[klik] Příklady. Náš hook: po každé úpravě Prettier. Malý Node skript, ať funguje i na Windows.
Stop hook: "Stop" → "npx tsc -b 1>&2 || exit 2" (u Vite nutně -b). Exit 2 ho vrátí do práce (max 8× za sebou).
Pravidlo z docs: když v CLAUDE.md začnete psát VELKÁ PÍSMENA, patří to do hooku.
Deny pravidlo: Read(./.env) zablokuje i cat .env, v každém režimu. Skript, který si soubor otevře sám, nezachytí.
[klik] Pravidlo od Lydie Hallie (tým Claude Code): dá se to vrátit? Špatný kód ano. Zahozené změny nebo uniklý klíč ne.`,
  },
  {
    id: 'krok1b', title: 'Krok 1b: CLAUDE.md a hook', steps: 1, Component: Krok1bSlide, section: B1,
    notes: `Nejdřív ukázat živě /init a hook, pak práce.
Má každá založený projekt? Zkontrolovat i přepínač režimů: v Plan by Claude CLAUDE.md nezapsal.
Kdo už CLAUDE.md má, ať /init pustí taky, jen ho doplní. Když /init nabídne /import z Codexu nebo Gemini, přeskočit.
Kdo nestíhá: uložit práci a git reset --hard origin/krok-1 v terminálu, ne přes Clauda (Auto ho blokuje). Postup je v Krocích. Pauza po tomhle kroku.`,
  },

  // ------------------------------------------------------------------ blok 2
  {
    id: 'b2', title: 'Blok 2', Component: Blok2Slide, section: B2,
    notes: `Po pauze: z obrázku do Reactu. A ne do fialového gradientu.`,
  },
  {
    id: 'slop', title: 'AI vzhled', steps: 3, Component: SlopSlide, section: B2,
    notes: `Poznáváte? (smích) Fialový gradient, Inter, „Revolutionize“, tři karty s emoji.
[klik] Vyjmenovat. [klik] Proč: model bez zadání vybere nejčastější volbu. Anthropic tomu říká distributional convergence.
Za fialovou prý může výchozí indigo z Tailwindu.
A pozor, slop se posouvá. Chase AI (video z 29. 11.): „nemyslím fialový slop z roku 2024, myslím průměrný výstup AI“. Oficiální skill frontend-design dnes jako AI poznávací znamení jmenuje krémovou, patkové písmo a terakotu. (Naše skica je teplá a hravá, takže pozor, ať nesklouzneme do nového průměru.)`,
  },
  {
    id: 'taste', title: 'Jak dát AI vkus', steps: 2, Component: TasteSlide, section: B2,
    notes: `Pět způsobů. Nejsilnější je reference (obrázek) + design tokeny + konkrétní slova.
Design tokeny jsou pojmenované proměnné pro vzhled, proto „design tokeny (proměnné)“. S tokeny, které spotřebovává AI, nemají nic společného.
Říct, co NE: samotný zákaz nestačí, model sklouzne k jinému průměru. Vždycky přidejte i to, co chcete.
[klik] Nice to have, neinstalujeme společně: „Tohle je plugin frontend-design od Anthropicu. Je to pár stránek textu, které Clauda učí přemýšlet jako designér: nejdřív plán, pak kód, a pryč s tím, co vypadá jako každá druhá AI appka. Dnes ho nepotřebujeme, protože máme skicu. Hodí se, až budete doma začínat bez návrhu.“
Kdo ho chce: návod je v Krocích (krok 2). Nainstalovat před novou session, v rozdělané se nemusí načíst.
Z komunity je nejpoužívanější Impeccable (vznikl jako fork frontend-design), víc na dalším slajdu.`,
  },
  {
    id: 'design-kit', title: 'Výbava z komunity', steps: 2, Component: DesignKitSlide, section: B2,
    notes: `Výběr z videa Chase AI (29. 11., odkaz ve Zdrojích):
• Impeccable: na hotové UI. /impeccable critique karta koně → co je generické, /impeccable polish.
• awesome-design-md: jazyk značky (barvy, fonty, mezery) v jednom souboru. Žádná instalace.
• React Bits: mikro efekty, ne celá appka. Licence MIT + Commons Clause, v appce použít jde, přeprodávat ne.
• /design: vestavěný, varianty ještě před kódem. Vznikne artifact, tedy stránka na claude.ai, a v ní canvas s návrhy vedle sebe. Dají se tam i ručně upravit a stáhnout jako PNG nebo PDF.
[klik] Skills z internetu jsou instrukce a často i skripty a hooky (Impeccable má telemetrii, Taste Skill Stop hook na 10 minut). Stejně jako u MCP: jen důvěryhodné.`,
  },
  {
    id: 'sketch', title: 'Skica', steps: 2, Component: SketchSlide, section: B2,
    notes: `Náš podklad: skica od „designérky“. Tři obrazovky, červené poznámky.
[klik] Prompt: reference + design slovy + co ne + nejdřív design tokeny.
Proč nejdřív design tokeny? Aby si Claude nevymýšlel v každé komponentě jiný odstín. A až v bloku 3 najdeme špatný kontrast, opravíme jeden řádek.`,
  },
  {
    id: 'skills', title: 'Skills', steps: 4, Component: SkillsSlide, section: B2,
    notes: `Skill = složka s návodem. [klik] Do kontextu jde jen popis. [klik] Celý SKILL.md, až když je potřeba. [klik] Přílohy, až na ně dojde.
Tomu se říká progressive disclosure. [klik] Proto jich můžete mít desítky. Náš skill novy-kun přidá koně i s obrázkem.
Skills fungují i v Claude.ai a dalších nástrojích (standard Agent Skills).`,
  },
  {
    id: 'eyes', title: 'Dej AI oči', steps: 3, Component: EyesSlide, section: B2,
    notes: `Bez prohlížeče Claude kóduje poslepu: napíše CSS a doufá.
[klik] Dnes používáme vestavěný prohlížeč v appce (⌘⇧B) s Auto-verify. Claude in Chrome, když potřebujete svůj přihlášený prohlížeč. Playwright MCP pro jiné nástroje.
Živě ukázat: screenshot na 375 px vedle skici a „oprav rozdíly“.
[klik] ⌘⇧S: kliknu na prvek v prohlížeči a napíšu „větší a kulatější“. Claude ví, o kterou komponentu jde. Začátečníci neumí pojmenovat prvek, tohle to řeší.
Viewport menu v panelu prohlížeče: mobil (s dotykem!) a tmavý režim. Swipe testovaný jen na desktopu není otestovaný.`,
  },
  {
    id: 'mcp', title: 'MCP', steps: 3, Component: McpSlide, section: B2,
    notes: `MCP = USB-C pro AI. Standardní zásuvka na nové nástroje.
[klik] Přidání: .mcp.json v projektu, nebo ať to udělá Claude. [klik] Bezpečnost: MCP server je kód, který běží u vás. Jen důvěryhodné.`,
  },
  {
    id: 'krok2', title: 'Krok 2: ze skici do komponent', steps: 1, Component: Krok2Slide, section: B2,
    notes: `Živě ukázat (prompt, design tokeny, screenshot ve vestavěném prohlížeči, oprava). Pak pracují samy.
Kdo je rychlá: skill /novy-kun. Kdo nestíhá: origin/krok-2.`,
  },
  {
    id: 'verify', title: 'Ověření', steps: 3, Component: VerifySlide, section: B2,
    notes: `Nejdůležitější tip večera. Boris Cherny (autor Claude Code): když má Claude zpětnou vazbu, výsledek je 2–3× lepší.
[klik] Čím ověřovat. /verify je vestavěný: pustí appku a proklikne ji. Tým Claude Code (blog, 16. 11.): „Spustit appku od začátku do konce je důležitější než testy.“
[klik] Chtějte důkaz. „Hotovo ✨“ není důkaz. A dejte to do CLAUDE.md, nebo rovnou do Stop hooku.`,
  },
  {
    id: 'tdd', title: 'Testy s AI', steps: 2, Component: TddSlide, section: B2,
    notes: `Testy nechte napsat Clauda, ale zelená sama o sobě nic neznamená.
[klik] Když AI píše kód i testy, testy často potvrdí, co kód dělá, i když je to blbě. A agenti občas test upraví, aby prošel. Hlídejte diff testů a appku proklikejte. V bloku 3 to uvidíte: testy i build projdou, a přesto tam jsou tři chyby.
Kdyby se někdo ptal na TDD: u záludné chyby se hodí nechat si ukázat, že test bez opravy selže. Není to povinnost.`,
  },
  {
    id: 'krok3', title: 'Krok 3: swipe, shody, testy', steps: 1, Component: Krok3Slide, section: B2,
    notes: `Největší krok. Živě: režim Plan, prompt, výstup testů a proklikání appky. Pak práce.
Rychlice: krok 4 (seznam shod). Na začátku bloku 3 všichni skočí na krok-4, takže zpoždění se smaže. Pauza.`,
  },

  // ------------------------------------------------------------------ blok 3
  {
    id: 'b3', title: 'Blok 3', Component: Blok3Slide, section: B3,
    notes: `Ship it! Debug, polish a deploy.`,
  },
  {
    id: 'absolutely', title: 'You’re absolutely right', steps: 3, Component: AbsolutelyRightSlide, section: B3,
    notes: `Kdo to zažil? (ruce) [klik] Klasika. [klik] Sykofancie: model rád souhlasí a hlásí úspěch. Proto důkazy, ne sliby.`,
  },
  {
    id: 'debug', title: 'Debugging', steps: 3, Component: DebugSlide, section: B3,
    notes: `Na běžnou chybu tohle nepotřebujete: popsat, „oprav to“, hotovo. Dnešní modely příčinu většinou najdou samy. Těchhle šest kroků je pro chybu, která se vrací: nejdřív najít a pochopit, pak opravit.
[klik] Nejmenší oprava a k ní test, ať se chyba nevrátí. [klik] Když se problém opakuje, pomůže i nová session a lepší zadání. V lovu chyb si vyzkoušíme první část: najít a sepsat, zatím neopravovat.`,
  },
  {
    id: 'bughunt', title: 'Krok 5a: lov chyb', steps: 1, Component: BugHuntSlide, section: B3,
    notes: `VŠICHNI skočí na krok-4 (svou práci si uloží). Jsou v něm 3 chyby: obnovení stránky, počítadlo shod, pád po posledním koni.
Nejdřív hledat bez oprav. Kdo najde všechny tři první, vyhrává mrkev 🥕 (nebo nálepku).
Rozbor: všechny tři jsou typické AI chyby a žádnou nechytil TypeScript ani testy.`,
  },
  {
    id: 'subagents', title: 'Subagenti', steps: 4, Component: SubagentsSlide, section: B3,
    notes: `Subagent = pomocník s vlastním kontextem. [klik] Náš a11y-reviewer: čistá hlava, smí jen číst.
[klik] Zpátky přijde jen shrnutí, ne hromada přečtených souborů. (Šetřit kontext už ale dnes není hlavní důvod, s 1M tokeny dochází málokdy. Oficiální docs to mají v „co už nemusíte dělat“.)
[klik] Hlavní důvod: nezávislý pohled. Kdo kód psal, nevidí v něm chyby. Proto i /code-review.
Ukázat živě /context v dlouhé konverzaci: teď už je v něm co vidět.`,
  },
  {
    id: 'a11y', title: 'Přístupnost', steps: 2, Component: A11ySlide, section: B3,
    notes: `Šest věcí, které se vyplatí zkontrolovat. Claude je v přístupnosti celkem dobrý, ale ověřte si to. Kontrast: naše oranžová s bílým textem měla 2,8:1. Oprava v design tokenu.
[klik] EAA platí od června 2025. Pravidla do CLAUDE.md, kontrola do linteru (jsx-a11y) a do subagenta.`,
  },
  {
    id: 'polish', title: 'Krok 5b: přístupnost a mobil', steps: 1, Component: PolishSlide, section: B3,
    notes: `Subagent si vezmou z checkpointu jedním příkazem (git checkout origin/krok-5 -- .claude/agents/).
Kdo nestíhá, přeskočí rovnou na nasazení. Nasadit chceme stihnout všichni!`,
  },
  {
    id: 'deploy', title: 'Nasazení', steps: 2, Component: DeploySlide, section: B3,
    notes: `Push → Actions (testy, build) → Pages.
[klik] Claude to zvládne celé přes gh. Jde to i v Auto. Rizikové věci (force push, nasazení, remote, který jste nezadaly) sice blokuje, ale když je v zadání přesně pojmenujete, většinou je pustí. Proto je náš prompt tak konkrétní. Když něco přesto zablokuje, napište, co povolujete. Kdo chce každý krok odklepnout, přepne na Manual.`,
  },
  {
    id: 'krok6', title: 'Krok 6: ship it', steps: 1, Component: Krok6Slide, section: B3,
    notes: `Nejdřív gh auth status. Není přihlášená: gh auth login. Mezi scopes chybí workflow: gh auth refresh -h github.com -s workflow.
Prompt z Kroků. Doma si repo založte hned na začátku, dnes je na konci kvůli checkpointům. Kdo nestihne, prompt má v Krocích a dodělá to doma.
Kdo chce, ukáže svou appku na mobilu nebo na plátně. 🎉`,
  },

  // ------------------------------------------------------------------ závěr
  {
    id: 'habits', title: '10 návyků', steps: 2, Component: HabitsSlide, section: END,
    notes: `Shrnutí. Všechno je i v Taháku na webu. [klik]`,
  },
  {
    id: 'underused', title: 'Co lidi nepoužívají', steps: 3, Component: UnderusedSlide, section: END,
    notes: `Používají lidi všechno, co Claude Code umí? Většinou ne, berou ho jako chat s autocomplete.
Doplnit vlastní zkušenost: poslední cool věc, kterou jsem objevil, a tip pro kamaráda na „basic levelu“.
[klik] /verify si appku pustí sám. „be ambitious“ je podle oficiálních docs jediná fráze, která pořád pomáhá: Claude čte zadání skromně a udělá nejmenší verzi, co projde.
[klik] Paralelní sessions: ⌘N a každá ve vlastním worktree. Cloud session: místo This computer vybrat prostředí pod Cloud a místo složky repo.
Výstupní styl Learning (Claude nechá kus kódu na vás) v appce zatím jen přes "outputStyle": "Learning" v .claude/settings.local.json.`,
  },
  {
    id: 'next', title: 'Co dál', steps: 3, Component: NextSlide, section: END,
    notes: `AI jam #3: backend. Chat s koňmi! [klik] Doma si zkuste. [klik] Principy platí v každém nástroji.
Kam to směřuje: v Anthropicu běží desítky sessions naráz, hodiny, v cloudu. Claude Code projects (beta) mají jednu hlavní session, která řídí ostatní. Základ je ale to, co jsme dělali dnes: jasné zadání a kontroly, které projdou, nebo neprojdou. Video Lydie Hallie je ve Zdrojích.`,
  },
  {
    id: 'thanks', title: 'Díky', Component: ThanksSlide, section: END,
    notes: `Díky koučům, React Girls a partnerovi.`,
  },
  {
    id: 'closing', title: 'React Girls', bare: BRAND_BG, Component: ClosingSlide,
    notes: `Nech svítit na konci, při povídání a focení.`,
  },
]
