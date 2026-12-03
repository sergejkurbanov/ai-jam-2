import type { SlideProps } from '../deck/types'
import { Exercise, Prompt, Reveal, Section, Slide } from '../components/ui'

export function Blok1Slide() {
  return (
    <Section
      n="1"
      horse="doubek"
      title={<>Než napíšeš první prompt</>}
      sub={<>Naučíme AI tvůj projekt, ať přestane vymýšlet vlastní konvence a píše kód, jaký chceš vidět v code review.</>}
    />
  )
}

/* ------------------------------------------------------------------ */
export function NewColleagueSlide({ step }: SlideProps) {
  return (
    <Slide kicker="Proč AI vymýšlí vlastní konvence" title="Každý den je pro Clauda první den v práci">
      <div className="grid2">
        <Reveal step={step} at={0}>
          <div className="card" style={{ height: '100%' }}>
            <div className="h3">Nová kolegyně 👩‍💻</div>
            <ul className="list" style={{ marginTop: 24 }}>
              <li>📚 dostane onboarding</li>
              <li>👀 kouká, jak to dělají ostatní</li>
              <li>🙋‍♀️ ptá se, když neví</li>
              <li>🧠 za měsíc to umí sama</li>
            </ul>
          </div>
        </Reveal>
        <Reveal step={step} at={1}>
          <div className="card" style={{ height: '100%', background: 'var(--ink)', color: '#fff3e3' }}>
            <div className="h3">Claude 🤖</div>
            <ul className="list" style={{ marginTop: 24 }}>
              <li>📚 onboarding = <b>CLAUDE.md</b></li>
              <li>👀 kouká, jen když mu řekneš kam</li>
              <li>🙋‍♀️ ptá se, jen když ho o to požádáš</li>
              <li>🧠 zítra ráno zapomene všechno</li>
            </ul>
          </div>
        </Reveal>
      </div>
      <Reveal step={step} at={2}>
        <p className="body" style={{ marginTop: 40 }}>
          Když mu konvence neřekneš, vezme ty <span className="hl">nejprůměrnější z internetu</span>. Ne ty vaše.
        </p>
      </Reveal>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
export function InterviewSlide({ step }: SlideProps) {
  return (
    <Slide kicker="Trik č. 1" title="Nech se vyzpovídat">
      <div className="grid2" style={{ alignItems: 'start' }}>
        <div>
          <p className="body">
            Místo dlouhého zadání, na které stejně půlku zapomeneš, ať se Claude ptá tebe. Pár otázek najednou, odpovíš v bodech.
          </p>
          <Reveal step={step} at={1}>
            <p className="body" style={{ marginTop: 32 }}>
              <b>Tip na doma:</b> u většího projektu ať to na konci sepíše do <code className="mono">SPEC.md</code>. Máš kontext i pro příští session.
            </p>
          </Reveal>
        </div>
        <Prompt>
          Přečti si <span className="c">@podklady/brief.md</span> a prohlédni si <span className="c">@podklady/skica.png</span>.{'\n'}
          Chystáme se v této složce založit projekt: Vite + React + TypeScript, Tailwind CSS v4, Vitest a Prettier, balíčky přes npm.{'\n'}
          Jen základ, který jde pustit přes `npm run dev` a ukáže nadpis „Koníček 🐴“.{'\n'}
          Zatím žádné komponenty appky, <span className="c">žádný CLAUDE.md ani hooky</span>, ty přijdou potom.{'\n'}
          Složku podklady/ nemaž ani nepřesouvej.{'\n\n'}
          Než cokoliv navrhneš, <span className="c">polož mi najednou nejvýš 5 otázek</span>, které nejvíc ovlivní výsledek.{'\n'}
          <span className="c">Ke každé napiš, co bys zvolil ty.</span> Až odpovím, připrav plán.
        </Prompt>
      </div>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
export function PlanSlide({ step }: SlideProps) {
  const phases = [
    ['🔎', 'Prozkoumej', 'ať si přečte, co je potřeba'],
    ['🗺️', 'Naplánuj', 'plán si přečti a oprav'],
    ['🛠️', 'Naprogramuj', 'po malých krocích'],
    ['📦', 'Commitni', 'záchytný bod'],
  ]
  return (
    <Slide kicker="Trik č. 2" title="Plán před kódem">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
        {phases.map(([e, t, s], i) => (
          <Reveal key={t} step={step} delay={i * 0.1}>
            <div className="card" style={{ textAlign: 'center', background: i === 1 ? 'var(--ink)' : undefined, color: i === 1 ? '#fff3e3' : undefined }}>
              <div style={{ fontSize: 72 }}>{e}</div>
              <div className="h3">{t}</div>
              <div className="small" style={{ color: i === 1 ? '#d9c7b4' : undefined }}>{s}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal step={step} at={1}>
        <div className="grid2" style={{ marginTop: 56 }}>
          <div>
            <div className="h3">Plan mode</div>
            <p className="body" style={{ marginTop: 12 }}>
              Přepínač režimů pod polem pro zprávu → <b>Plan</b> (<span className="kbd">⌘⇧M</span>).
              Claude jen čte a přemýšlí, nic nemění.
            </p>
          </div>
          <div>
            <div className="h3">Proč?</div>
            <p className="body" style={{ marginTop: 12 }}>
              Claude přepíše 400 řádků za pár minut. Ty je ale musíš přečíst. Plán přečteš za minutu a špatný směr chytíš hned.
            </p>
          </div>
        </div>
      </Reveal>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
export function ClaudeMdSlide({ step }: SlideProps) {
  return (
    <Slide kicker="Paměť projektu" title="CLAUDE.md">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 64 }}>
        <div style={{ display: 'grid', gap: 28, alignContent: 'start' }}>
          <div className="card">
            <div className="h3 meadow">✓ Patří tam</div>
            <p className="body" style={{ marginTop: 10 }}>jen to, co Claude <b>z kódu nevyčte</b>: pravidla týmu · záludnosti · co jsi musela opravit dvakrát</p>
          </div>
          <Reveal step={step} at={1}>
            <div className="card">
              <div className="h3 rose">✗ Nepatří tam</div>
              <p className="body" style={{ marginTop: 10 }}>
                popis složek a stacku · romány · <span className="mono">DŮLEŽITÉ!!!</span> (modely to pak přehánějí)
              </p>
            </div>
          </Reveal>
          <Reveal step={step} at={2}>
            <p className="body">
              <code className="mono">/init</code> napíše první verzi, pak ji zkrať. Úklid: <code className="mono">/doctor prompt-audit</code>
            </p>
          </Reveal>
        </div>
        <Prompt label="CLAUDE.md (Koníček)" style={{ fontSize: 23 }}>
          <span className="c"># Koníček 🐴</span>{'\n'}
          Tinder pro koně. Zadání: <span className="c">@podklady/brief.md</span>{'\n\n'}
          <span className="c">## Pravidla</span>{'\n'}
          - jedna komponenta na soubor v src/components/{'\n'}
          - logika bez Reactu do src/lib/ a s testem{'\n'}
          - texty česky a s humorem, kód anglicky{'\n'}
          - barvy a fonty jen z design tokenů (proměnných){'\n'}
          - nové závislosti jen po domluvě{'\n'}
          - <span className="c">než řekneš „hotovo“, musí projít</span>{'\n'}
          {'  '}<span className="c">npm run build a npm test</span>
        </Prompt>
      </div>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
export function WhereSlide({ step }: SlideProps) {
  const rows: [string, string, string][] = [
    ['CLAUDE.md', 'pravidla, která platí vždy', 'vždy v kontextu'],
    ['.claude/rules/*.md', 'pravidla jen pro některé soubory', 'když sáhne na ty soubory'],
    ['.claude/skills/', 'návod na opakovaný úkol', 'když ho potřebuje (nebo /jméno)'],
    ['.claude/agents/*.md', 'pomocník s vlastní hlavou', 'když ho zavolá'],
    ['.claude/settings.json', 'hooky a zákazy (deny)', 'vždy, hlídá je Claude Code'],
    ['.claude/hooks/', 'skripty, které hooky spouští', 'když je zavolá hook ze settings.json'],
    ['.mcp.json', 'MCP: nové nástroje (Figma, DB…)', 'když je použije'],
  ]
  return (
    <Slide kicker="Mapa projektu" title="Kam s čím?">
      <div style={{ display: 'grid', gap: 12 }}>
        <div className="row3 head"><span>Soubor</span><span>Co tam dát</span><span>Kdy se načte</span></div>
        {rows.map(([a, b, c], i) => (
          <Reveal key={a} step={step} at={i < 2 ? 0 : i < 4 ? 1 : 2} y={12}>
            <div className="row3"><span className="mono">{a}</span><span>{b}</span><span className="muted">{c}</span></div>
          </Reveal>
        ))}
      </div>
      <p className="small" style={{ marginTop: 20 }}>
        Všechno commitni, ať to má celý tým. <code className="mono">AGENTS.md</code> přečte Claude jen tehdy, když nemáš CLAUDE.md. Máš oba? Do CLAUDE.md dej řádek <code className="mono">@AGENTS.md</code>.
      </p>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
export function HookSlide({ step }: SlideProps) {
  return (
    <Slide kicker="Trik č. 3" title="CLAUDE.md je prosba. Hook je zákon.">
      <div className="grid2" style={{ alignItems: 'start' }}>
        <div>
          <p className="body">
            „Formátuj kód Prettierem“ v CLAUDE.md Claude <i>většinou</i> dodrží. Hook proběhne <b>vždycky</b>: je to příkaz, který
            spustí Claude Code, ne model.
          </p>
          <Reveal step={step} at={1}>
            <ul className="list" style={{ marginTop: 36 }}>
              <li>🎨 po úpravě souboru: Prettier, ESLint</li>
              <li>🛑 když chce skončit: nepustí ho, dokud neprojdou typy</li>
              <li>🚫 co nesmí nikdy: deny pravidlo, platí i v Auto</li>
            </ul>
          </Reveal>
          <Reveal step={step} at={2}>
            <p className="body" style={{ marginTop: 36 }}>
              Kdy pravidlo? <span className="hl">Když to Claude jednou pokazí, dá se to vrátit?</span> Ano: nech to na něm. Ne: deny nebo hook.
            </p>
          </Reveal>
        </div>
        <Prompt label=".claude/settings.json" style={{ fontSize: 24 }}>
          {'{\n  "permissions": {\n    "'}<span className="c">deny</span>{'": ["'}<span className="c">Read(./.env)</span>{'"]\n  },\n  "hooks": {\n    "'}<span className="c">PostToolUse</span>{'": [{\n      "matcher": "'}<span className="c">Edit|Write</span>{'",\n      "hooks": [{\n        "type": "command",\n        "command": "'}<span className="c">node .claude/hooks/format.mjs</span>{'"\n      }]\n    }]\n  }\n}'}
        </Prompt>
      </div>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
export function Krok1aSlide({ step }: SlideProps) {
  return (
    <Exercise
      step={step}
      krok="Krok 1a"
      title="Otázky, plán, schválit"
      checkpoint="krok-1"
      rescueNote="(je v něm i hotový krok 1b; svou práci si nejdřív ulož, viz Kroky)"
      todo={[
        <>Přepni režim na <b>Plan</b></>,
        <>Pošli prompt z <b>Kroků</b>: <i>„polož mi najednou nejvýš 5 otázek“</i></>,
        <>Odpověz na otázky. Claude pak připraví plán</>,
        <><b>Přečti plán</b>, oprav ho, pak schval</>,
      ]}
      done={<>Plán je schválený a Claude zakládá projekt. Nech ho pracovat, jedeme dál.</>}
    />
  )
}

/* ------------------------------------------------------------------ */
export function Krok1bSlide({ step }: SlideProps) {
  return (
    <Exercise
      step={step}
      krok="Krok 1b"
      title="Nauč Clauda svůj projekt"
      checkpoint="krok-1"
      todo={[
        <>Projekt je založený a už nejsi v režimu <b>Plan</b>?</>,
        <><code className="mono">/init</code> a doplň pravidla do CLAUDE.md</>,
        <>Hook: Prettier po každé úpravě</>,
        <><i>„Commitni to.“</i></>,
      ]}
      done={<><code className="mono">npm run dev</code> ukáže „Koníček 🐴“, máš CLAUDE.md a první commit.</>}
    />
  )
}
