import { useState, useEffect, useRef } from "react";
import Loader from "./Loader";

/* ─── DATA ─────────────────────────────────────────────────── */
const STEPS = [
  {
    id: 1, title: "Planejamento", subtitle: "Briefing e PRD", icon: "01",
    color: "#C9A84C", tag: "Estratégia",
    description: "Tudo começa com a definição clara do problema a ser resolvido e do storytelling do projeto.",
    topics: [
      { name: "Briefing", detail: "Define a dor do cliente e o que será criado. Responde a pergunta fundamental: qual problema estou resolvendo e para quem?" },
      { name: "PRD — Documento de Requisitos do Produto", detail: "Detalha as funcionalidades e a estrutura básica do sistema. É vital antes de qualquer desenho pois serve de base para todos os comandos da IA nas etapas seguintes." },
    ],
    tip: "Quanto mais detalhado seu PRD, menos tokens você gasta corrigindo erros depois. Escreva como se fosse explicar para alguém que nunca viu seu produto.",
    links: [
      { label: "Notion — Template de PRD", url: "https://www.notion.so/templates/product-requirements-document" },
      { label: "Prompt Engineering (Anthropic)", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" },
    ],
  },
  {
    id: 2, title: "PRP Design", subtitle: "Prompt Requirement Development", icon: "02",
    color: "#7EB8C9", tag: "Prompts",
    description: "Transforme o briefing em instruções técnicas específicas para a IA — uma por tela.",
    topics: [
      { name: "Prompts específicos por tela", detail: "O objetivo é gerar um prompt separado para cada tela do sistema. Nunca peça 'o sistema inteiro' de uma vez — isso gera resultados genéricos." },
      { name: "Descreva o conteúdo de cada tela", detail: "Para cada tela, descreva o que ela precisa conter, qual ação o usuário realiza, e qual é o objetivo dela. Isso vira o prompt de prototipagem." },
    ],
    tip: "Um prompt por tela = muito mais precisão. Divida para conquistar. A IA fica muito melhor quando o escopo é reduzido.",
    links: [
      { label: "Prompting Guide (PT-BR)", url: "https://www.promptingguide.ai/pt" },
      { label: "Técnicas de Few-Shot Prompting", url: "https://www.promptingguide.ai/pt/techniques/fewshot" },
    ],
  },
  {
    id: 3, title: "Prototipagem", subtitle: "No Skit — Google", icon: "03",
    color: "#8FBC8F", tag: "Design",
    description: "Use o Skit (gratuito do Google) para visualizar todas as telas rapidamente antes de escrever uma linha de código.",
    topics: [
      { name: "Inserir prompts no Skit", detail: "Os prompts do PRP Design vão direto no Skit para gerar os layouts iniciais automaticamente. A ferramenta cria wireframes navegáveis baseados nos seus prompts." },
      { name: "Ajustes visuais diretos", detail: "Cores, arredondamento de bordas, alinhamentos e variações de paleta podem ser ajustados diretamente na interface, sem código." },
    ],
    tip: "Não perfeccione o protótipo aqui. Objetivo: validar o fluxo de navegação e a lógica das telas, não o design final.",
    links: [
      { label: "Skit — Google (gratuito)", url: "https://skit.google" },
      { label: "v0.dev — Alternativa Vercel", url: "https://v0.dev" },
    ],
  },
  {
    id: 4, title: "Exportação", subtitle: "Para o EA Studio — Google", icon: "04",
    color: "#B09EC9", tag: "Código",
    description: "Após validar o fluxo visual, exporte as telas para o EA Studio converter o design em código limpo.",
    topics: [
      { name: "Design → HTML/CSS automático", detail: "O EA Studio analisa o protótipo e gera a estrutura de front-end correspondente. O código resultante é semântico e bem organizado." },
      { name: "Por que EA Studio e não outros?", detail: "Gratuito para contas Google, integra com o GitHub nativamente, e gera código de alta qualidade que não 'quebra' nas etapas de implementação com IA." },
    ],
    tip: "Código de qualidade gerado aqui economiza centenas de tokens e horas de depuração nas etapas seguintes. Não pule essa etapa.",
    links: [
      { label: "Google AI Studio", url: "https://aistudio.google.com" },
      { label: "Figma to Code (alternativa)", url: "https://www.figma.com/community/plugin/842128343887487928" },
    ],
  },
  {
    id: 5, title: "Design System", subtitle: "Tokenização e Componentização", icon: "05",
    color: "#E08080", tag: "Arquitetura",
    description: "A etapa mais crítica do fluxo. Invista tempo aqui — ela determina a qualidade e o custo de todo o restante.",
    topics: [
      { name: "Tokenização", detail: "Organize as variáveis do sistema: cores, tipografia, espaçamentos, tamanhos. São as 'peças de LEGO' reutilizáveis em todo o projeto." },
      { name: "Componentização", detail: "Crie elementos reutilizáveis: botões, cards, formulários, menus. Altere em um lugar → muda em todo o sistema automaticamente." },
      { name: "⚠️ O custo de ignorar essa etapa", detail: "Sem componentização, a IA precisa reescrever 2.000+ linhas de código para alterar um único texto. Isso gera erros em cascata e desperdiça tokens." },
    ],
    tip: "Dedique o dobro do tempo que acha necessário aqui. Cada hora investida nessa etapa economiza dez horas de retrabalho depois.",
    links: [
      { label: "O que é Design System — Alura", url: "https://www.alura.com.br/artigos/design-system" },
      { label: "CSS Design Tokens — CSS Tricks", url: "https://css-tricks.com/what-are-design-tokens/" },
    ],
  },
  {
    id: 6, title: "Implementação", subtitle: "Vibe Coding com IA", icon: "06",
    color: "#C9A84C", tag: "Dev",
    description: "Com o front-end estruturado e componentizado, adicione lógica de negócio e banco de dados.",
    topics: [
      { name: "Ferramentas recomendadas", detail: "Claude Code (preferida para tarefas técnicas complexas), Lovable, Cursor IDE ou Bolt.new. Cada ferramenta tem um perfil ideal — veja a comparação no menu." },
      { name: "O Design System protege você", detail: "Como o código já está organizado em componentes e tokens, qualquer IA que você usar cometerá muito menos erros — independente da qualidade do modelo." },
    ],
    tip: "Claude Code e AI Studio = mais controle técnico, menos surpresas. Lovable = mais rápido para iniciantes, mas acumula dívida técnica com o tempo.",
    links: [
      { label: "Claude Code — Anthropic", url: "https://claude.ai/code" },
      { label: "Cursor IDE", url: "https://www.cursor.com" },
      { label: "Lovable.dev", url: "https://lovable.dev" },
      { label: "Bolt.new", url: "https://bolt.new" },
    ],
  },
  {
    id: 7, title: "Versionamento", subtitle: "Deploy com Git e GitHub", icon: "07",
    color: "#7EB8C9", tag: "Deploy",
    description: "O GitHub não é uma etapa final — é a espinha dorsal de todo o processo. Use desde o início.",
    topics: [
      { name: "Commits como pontos de restauração", detail: "Cada alteração relevante deve virar um commit. Se a IA quebrar algo, você volta ao estado anterior em segundos. Commit cedo, commit sempre." },
      { name: "Sincronização entre ferramentas", detail: "Git permite que Claude Code, Lovable e Cursor trabalhem no mesmo repositório de forma sincronizada, sem conflitos ou perda de código." },
    ],
    tip: "Git não é opcional nesse fluxo. É a única garantia de que você pode experimentar, errar e voltar atrás sem perder trabalho.",
    links: [
      { label: "GitHub — Criar conta grátis", url: "https://github.com" },
      { label: "Git para iniciantes (PT-BR)", url: "https://rogerdudler.github.io/git-guide/index.pt_BR.html" },
      { label: "Vercel — Deploy gratuito", url: "https://vercel.com" },
    ],
  },
];

const CMP = [
  { f: "Perfil de usuário",    a: "Técnico / Intermediário",  l: "Iniciante / Leigo" },
  { f: "Custo",                a: "Gratuito (conta Google)",  l: "Pago (tokens)" },
  { f: "Deploy",               a: "Manual / Mais complexo",   l: "Automático — 1 clique" },
  { f: "Qualidade do código",  a: "Alta — Escalável",         l: "Média — Dívida técnica" },
  { f: "Integração com DB",    a: "Manual",                   l: "Nativa com Supabase" },
  { f: "GitHub",               a: "Integração nativa",        l: "Suporte parcial" },
];

/* ─── STORAGE HELPERS ──────────────────────────────────────── */
const LS_KEY = "vibe-guide-v1";
const load = () => { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; } };
const save = (data) => { try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch {} };

/* ─── FILE HELPERS ─────────────────────────────────────────── */
const toB64 = (file) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(r.result);
  r.onerror = rej;
  r.readAsDataURL(file);
});

/* ─── ICONS ────────────────────────────────────────────────── */
const Icon = {
  check:  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  undo:   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 00-9-9 9 9 0 00-6 2.3L3 13"/></svg>,
  export: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  import: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  clip:   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/></svg>,
  trash:  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
  down:   <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
};

/* ─── APP ───────────────────────────────────────────────────── */
export default function App() {
  const [loaded, setLoaded] = useState(false);

  const stored = load();

  const [cur,      setCur]      = useState(stored.cur ?? 0);
  const [done,     setDone]     = useState(new Set(stored.done ?? []));
  const [notes,    setNotes]    = useState(stored.notes ?? {});
  const [files,    setFiles]    = useState(stored.files ?? {});
  const [panel,    setPanel]    = useState("step"); // "step" | "notes" | "cmp"
  const [toast,    setToast]    = useState(null);

  const importRef  = useRef();
  const fileRef    = useRef();

  // persist everything
  useEffect(() => {
    save({ cur, done: [...done], notes, files });
  }, [cur, done, notes, files]);

  const s = STEPS[cur];
  const pct = (done.size / STEPS.length) * 100;

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2800); };

  const goTo = (i) => { setCur(i); setPanel("step"); };
  const markDone   = () => { setDone(p => new Set([...p, cur])); if (cur < STEPS.length - 1) setCur(cur + 1); };
  const unmarkDone = (i) => setDone(p => { const n = new Set(p); n.delete(i); return n; });

  const saveNote = (val) => setNotes(p => ({ ...p, [cur]: val }));

  const handleFileUp = async (e) => {
    const picked = Array.from(e.target.files);
    for (const f of picked) {
      if (f.size > 4 * 1024 * 1024) { showToast("Arquivo muito grande (máx 4 MB)"); continue; }
      const data = await toB64(f);
      setFiles(p => ({ ...p, [cur]: [...(p[cur] || []), { name: f.name, type: f.type, data, size: f.size }] }));
    }
    e.target.value = "";
  };

  const removeFile = (stepIdx, fileIdx) =>
    setFiles(p => ({ ...p, [stepIdx]: p[stepIdx].filter((_, i) => i !== fileIdx) }));

  const downloadFile = (file) => {
    const a = document.createElement("a");
    a.href = file.data;
    a.download = file.name;
    a.click();
  };

  // Export
  const exportProject = () => {
    const blob = new Blob([JSON.stringify({ cur, done: [...done], notes, files }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `vibe-guide-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    showToast("Projeto exportado com sucesso!");
  };

  // Import
  const importProject = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = (ev) => {
      try {
        const d = JSON.parse(ev.target.result);
        if (d.done) setDone(new Set(d.done));
        if (d.notes) setNotes(d.notes);
        if (d.files) setFiles(d.files);
        if (typeof d.cur === "number") setCur(d.cur);
        showToast("Projeto importado com sucesso!");
      } catch { showToast("Arquivo inválido."); }
    };
    r.readAsText(file);
    e.target.value = "";
  };

  const stepFiles = files[cur] || [];
  const stepNote  = notes[cur]  || "";

  if (!loaded) return <Loader onFinish={() => setLoaded(true)} />;

  return (
    <div style={{ minHeight:"100vh", background:"var(--bg)", color:"var(--fg)", fontFamily:"var(--sans)", display:"flex", flexDirection:"column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap');
        :root {
          --bg:   #0C0B09;
          --bg2:  #111009;
          --bg3:  #181610;
          --border: #232118;
          --border2: #2c2920;
          --fg:   #E8E2D6;
          --fg2:  #9A9284;
          --fg3:  #5A5448;
          --gold: #C9A84C;
          --serif: 'Cormorant Garamond', Georgia, serif;
          --sans: 'Syne', system-ui, sans-serif;
          --mono: 'JetBrains Mono', monospace;
        }
        * { box-sizing:border-box; margin:0; padding:0; }
        ::selection { background: #C9A84C33; }
        ::-webkit-scrollbar { width:3px; height:3px; }
        ::-webkit-scrollbar-track { background:var(--bg2); }
        ::-webkit-scrollbar-thumb { background:var(--border2); border-radius:2px; }
        @keyframes fadeUp   { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
        @keyframes slideIn  { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:translateX(0)} }
        @keyframes toastIn  { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        .anim-step { animation: fadeUp .35s cubic-bezier(.22,1,.36,1) both; }
        .anim-panel { animation: fadeIn .2s ease both; }

        .nav-item { transition: all .18s; }
        .nav-item:hover { background: var(--bg3) !important; }
        .nav-item.active { background: var(--bg3) !important; }

        .btn-primary { cursor:pointer; transition: opacity .18s, transform .12s; }
        .btn-primary:hover { opacity:.88; }
        .btn-primary:active { transform:scale(.97); }
        .btn-ghost  { cursor:pointer; transition: all .18s; }
        .btn-ghost:hover  { color:var(--fg) !important; border-color:var(--border2) !important; }
        .link-tag { text-decoration:none; transition: all .18s; }
        .link-tag:hover { opacity:.75; border-color:currentColor !important; }

        .tab { cursor:pointer; transition:all .18s; }
        .tab:hover { color:var(--fg) !important; }
        .tab.active { color:var(--fg) !important; border-bottom-color: var(--gold) !important; }

        textarea { resize:vertical; }
        textarea:focus { outline:none; border-color: var(--border2) !important; }

        .file-row:hover .file-actions { opacity:1 !important; }
        .file-actions { opacity:0; transition:opacity .18s; }

        .toast { animation: toastIn .3s cubic-bezier(.22,1,.36,1); }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ background:"var(--bg2)", borderBottom:"1px solid var(--border)", padding:"0 28px", display:"flex", alignItems:"center", justifyContent:"space-between", height:56, position:"sticky", top:0, zIndex:30 }}>
        <div style={{ display:"flex", alignItems:"baseline", gap:12 }}>
          <h1 style={{ fontFamily:"var(--serif)", fontSize:22, fontWeight:300, letterSpacing:"-.01em", color:"var(--fg)" }}>
            Vibe Coding com IA
          </h1>
          <span style={{ fontFamily:"var(--mono)", fontSize:9, letterSpacing:".18em", color:"var(--fg3)", textTransform:"uppercase" }}>
            Guia Completo
          </span>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          {/* Import */}
          <input ref={importRef} type="file" accept=".json" style={{ display:"none" }} onChange={importProject}/>
          <button className="btn-ghost" onClick={() => importRef.current.click()} style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 12px", background:"transparent", border:"1px solid var(--border)", borderRadius:5, color:"var(--fg3)", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em", cursor:"pointer" }}>
            {Icon.import} Importar
          </button>
          {/* Export */}
          <button className="btn-ghost" onClick={exportProject} style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 12px", background:"transparent", border:"1px solid var(--border)", borderRadius:5, color:"var(--fg3)", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em", cursor:"pointer" }}>
            {Icon.export} Exportar
          </button>
          {/* Compare */}
          <button onClick={() => setPanel(panel==="cmp"?"step":"cmp")} style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 14px", background: panel==="cmp"?"var(--gold)":"transparent", border:`1px solid ${panel==="cmp"?"var(--gold)":"var(--border)"}`, borderRadius:5, color: panel==="cmp"?"#0C0B09":"var(--fg3)", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em", cursor:"pointer", fontWeight: panel==="cmp"?600:400, transition:"all .18s" }}>
            AI Studio vs Lovable
          </button>
        </div>
      </header>

      <div style={{ display:"flex", flex:1, minHeight:0, overflow:"hidden" }}>

        {/* ── SIDEBAR ── */}
        <aside style={{ width:220, background:"var(--bg2)", borderRight:"1px solid var(--border)", display:"flex", flexDirection:"column", flexShrink:0 }}>
          {/* Progress */}
          <div style={{ padding:"18px 18px 16px", borderBottom:"1px solid var(--border)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:9 }}>
              <span style={{ fontFamily:"var(--mono)", fontSize:9, letterSpacing:".16em", color:"var(--fg3)", textTransform:"uppercase" }}>Progresso</span>
              <span style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--gold)" }}>{done.size}/{STEPS.length}</span>
            </div>
            <div style={{ height:1, background:"var(--border)", borderRadius:1 }}>
              <div style={{ height:"100%", width:`${pct}%`, background:"var(--gold)", borderRadius:1, transition:"width .6s cubic-bezier(.22,1,.36,1)" }}/>
            </div>
            {done.size === STEPS.length && (
              <div style={{ marginTop:10, fontFamily:"var(--mono)", fontSize:9, color:"#7EB8C9", letterSpacing:".1em" }}>
                ✦ CONCLUÍDO
              </div>
            )}
          </div>

          {/* Nav */}
          <nav style={{ flex:1, overflowY:"auto", padding:"8px 0" }}>
            {STEPS.map((st, i) => {
              const active = cur===i && panel!=="cmp";
              const isDone = done.has(i);
              return (
                <div key={i} className={`nav-item${active?" active":""}`} onClick={() => goTo(i)}
                  style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 16px", borderLeft:`2px solid ${active?st.color:"transparent"}`, cursor:"pointer", background: active?"var(--bg3)":"transparent" }}>
                  <span style={{ fontFamily:"var(--mono)", fontSize:10, color: active?st.color: isDone?"var(--fg3)":"var(--fg3)", minWidth:22, letterSpacing:".04em" }}>
                    {isDone ? <span style={{ color:"#7EB8C9" }}>✓</span> : st.icon}
                  </span>
                  <div>
                    <div style={{ fontFamily:"var(--mono)", fontSize:8, color: active?st.color:"var(--fg3)", letterSpacing:".14em", textTransform:"uppercase", marginBottom:2 }}>{st.tag}</div>
                    <div style={{ fontSize:12, fontWeight:500, color: active?"var(--fg)": isDone?"var(--fg3)":"var(--fg2)", letterSpacing:"-.01em" }}>{st.title}</div>
                  </div>
                  {notes[i] && <div style={{ marginLeft:"auto", width:5, height:5, borderRadius:"50%", background:st.color, opacity:.6, flexShrink:0 }}/>}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* ── MAIN ── */}
        <main style={{ flex:1, overflowY:"auto", background:"var(--bg)" }}>

          {panel === "cmp" ? (
            /* COMPARISON PANEL */
            <div key="cmp" className="anim-panel" style={{ padding:"44px 52px", maxWidth:820 }}>
              <div style={{ fontFamily:"var(--mono)", fontSize:9, letterSpacing:".22em", color:"var(--fg3)", textTransform:"uppercase", marginBottom:12 }}>Referência</div>
              <h2 style={{ fontFamily:"var(--serif)", fontSize:40, fontWeight:300, letterSpacing:"-.02em", color:"var(--fg)", marginBottom:10, lineHeight:1.1 }}>
                AI Studio <em>versus</em> Lovable
              </h2>
              <p style={{ color:"var(--fg3)", fontSize:15, lineHeight:1.85, maxWidth:560, marginBottom:36, fontFamily:"var(--serif)", fontWeight:300 }}>
                O equilíbrio entre <strong style={{ color:"var(--fg)", fontWeight:500 }}>facilidade de uso inicial</strong> e{" "}
                <strong style={{ color:"var(--fg)", fontWeight:500 }}>qualidade técnica a longo prazo</strong>.
              </p>

              <table style={{ width:"100%", borderCollapse:"collapse", marginBottom:36 }}>
                <thead>
                  <tr>
                    {["Característica","AI Studio","Lovable"].map((h,i)=>(
                      <th key={i} style={{ textAlign:"left", padding:"9px 14px", borderBottom:"1px solid var(--border2)", fontFamily:"var(--mono)", fontSize:8, letterSpacing:".16em", textTransform:"uppercase", color: i===0?"var(--fg3)":i===1?"#7EB8C9":"#E08080", fontWeight:400 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CMP.map((r,i)=>(
                    <tr key={i} style={{ background: i%2===0?"var(--bg2)":"transparent" }}>
                      <td style={{ padding:"12px 14px", fontFamily:"var(--mono)", fontSize:11, color:"var(--fg3)", borderBottom:"1px solid var(--border)" }}>{r.f}</td>
                      <td style={{ padding:"12px 14px", fontSize:13, color:"var(--fg2)", borderBottom:"1px solid var(--border)", fontFamily:"var(--serif)", fontWeight:300, lineHeight:1.4 }}>{r.a}</td>
                      <td style={{ padding:"12px 14px", fontSize:13, color:"var(--fg2)", borderBottom:"1px solid var(--border)", fontFamily:"var(--serif)", fontWeight:300, lineHeight:1.4 }}>{r.l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
                {[
                  { c:"#7EB8C9", t:"AI Studio — Google", url:"https://aistudio.google.com",
                    pts:["Requer conhecimento técnico","Código de alta qualidade e escalável","Integração nativa com GitHub","Gratuito com conta Google","Deploy e DB são manuais"] },
                  { c:"#E08080", t:"Lovable", url:"https://lovable.dev",
                    pts:["Ideal para não-programadores","Melhora prompts automaticamente","Deploy com 1 clique","Supabase integrado nativamente","⚠️ Gera dívida técnica ao longo prazo"] },
                ].map(tool=>(
                  <div key={tool.t} style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderTop:`2px solid ${tool.c}`, borderRadius:"0 0 10px 10px", padding:24 }}>
                    <h3 style={{ fontFamily:"var(--serif)", fontSize:18, fontWeight:400, color:tool.c, marginBottom:14 }}>{tool.t}</h3>
                    <ul style={{ paddingLeft:16, color:"var(--fg3)", lineHeight:2, fontSize:13, fontFamily:"var(--serif)", fontWeight:300 }}>
                      {tool.pts.map((p,i)=><li key={i}>{p}</li>)}
                    </ul>
                    <a href={tool.url} target="_blank" rel="noreferrer" className="link-tag" style={{ display:"inline-block", marginTop:16, fontFamily:"var(--mono)", fontSize:9, color:tool.c, border:`1px solid ${tool.c}55`, borderRadius:4, padding:"5px 11px", letterSpacing:".1em", textTransform:"uppercase" }}>
                      Acessar →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* STEP PANEL */
            <div key={`s${cur}`} className="anim-step" style={{ padding:"44px 52px", maxWidth:820, minHeight:"100%" }}>

              {/* Step header */}
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:32 }}>
                <div>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14, flexWrap:"wrap" }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:9, letterSpacing:".2em", color:s.color, background:`${s.color}12`, padding:"3px 10px", borderRadius:3, textTransform:"uppercase" }}>
                      Etapa {s.icon} / {STEPS.length}
                    </span>
                    <span style={{ fontFamily:"var(--mono)", fontSize:9, letterSpacing:".14em", color:"var(--fg3)", background:"var(--bg2)", border:"1px solid var(--border)", padding:"3px 10px", borderRadius:3, textTransform:"uppercase" }}>
                      {s.tag}
                    </span>
                  {done.has(cur) && (
                      <button onClick={() => unmarkDone(cur)}
                        style={{ display:"flex", alignItems:"center", gap:6, fontFamily:"var(--mono)", fontSize:9, letterSpacing:".14em", color:"#7EB8C9", background:"#7EB8C912", border:"1px solid #7EB8C944", padding:"4px 12px", borderRadius:3, cursor:"pointer", transition:"all .18s" }}
                        onMouseEnter={e=>{ e.currentTarget.style.background="#E0808022"; e.currentTarget.style.color="#E08080"; e.currentTarget.style.borderColor="#E0808044"; }}
                        onMouseLeave={e=>{ e.currentTarget.style.background="#7EB8C912"; e.currentTarget.style.color="#7EB8C9"; e.currentTarget.style.borderColor="#7EB8C944"; }}>
                        {Icon.check} Concluída — clique para desmarcar
                      </button>
                    )}
                  </div>
                  <h2 style={{ fontFamily:"var(--serif)", fontSize:42, fontWeight:300, letterSpacing:"-.03em", lineHeight:1.05, color:"var(--fg)", marginBottom:6 }}>
                    {s.title}
                  </h2>
                  <div style={{ fontFamily:"var(--serif)", fontSize:17, fontStyle:"italic", color:s.color, fontWeight:300 }}>
                    {s.subtitle}
                  </div>
                </div>
                <div style={{ fontFamily:"var(--mono)", fontSize:52, fontWeight:700, color:"var(--border2)", userSelect:"none", lineHeight:1, flexShrink:0, marginTop:4 }}>
                  {s.icon}
                </div>
              </div>

              <p style={{ fontFamily:"var(--serif)", fontSize:16, fontWeight:300, color:"var(--fg2)", lineHeight:1.85, marginBottom:32, maxWidth:580 }}>
                {s.description}
              </p>

              {/* Tabs */}
              <div style={{ display:"flex", gap:0, borderBottom:"1px solid var(--border)", marginBottom:28 }}>
                {[["step","Conteúdo"],["notes","Anotações" + (stepNote?"  ·":"") + (stepFiles.length ? ` · ${stepFiles.length} arquivo${stepFiles.length>1?"s":""}`:"")] ].map(([id,label])=>(
                  <button key={id} className={`tab${panel===id?" active":""}`} onClick={() => setPanel(id)}
                    style={{ padding:"9px 18px", background:"none", border:"none", borderBottom:`2px solid transparent`, color: panel===id?"var(--fg)":"var(--fg3)", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".08em", cursor:"pointer", marginBottom:-1 }}>
                    {label}
                  </button>
                ))}
              </div>

              {/* CONTENT TAB */}
              {panel === "step" && (
                <div className="anim-panel">
                  <div style={{ fontFamily:"var(--mono)", fontSize:8, letterSpacing:".18em", color:"var(--fg3)", textTransform:"uppercase", marginBottom:14 }}>O que fazer</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:28 }}>
                    {s.topics.map((t,i)=>(
                      <div key={i} style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderLeft:`2px solid ${s.color}`, borderRadius:"0 8px 8px 0", padding:"16px 20px" }}>
                        <div style={{ fontFamily:"var(--sans)", fontSize:13, fontWeight:600, color:"var(--fg)", marginBottom:7, letterSpacing:"-.01em" }}>{t.name}</div>
                        <div style={{ fontFamily:"var(--serif)", fontSize:14, fontWeight:300, color:"var(--fg2)", lineHeight:1.8 }}>{t.detail}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tip */}
                  <div style={{ background:"var(--bg2)", borderTop:`1px solid ${s.color}55`, borderBottom:"1px solid var(--border)", borderLeft:"1px solid var(--border)", borderRight:"1px solid var(--border)", borderRadius:"0 0 8px 8px", padding:"14px 18px", marginBottom:28 }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:8, letterSpacing:".14em", color:s.color, textTransform:"uppercase", marginRight:10 }}>Dica</span>
                    <span style={{ fontFamily:"var(--serif)", fontSize:14, fontWeight:300, color:"var(--fg2)", lineHeight:1.8 }}>{s.tip}</span>
                  </div>

                  {/* Links */}
                  {s.links.length > 0 && (
                    <div style={{ marginBottom:38 }}>
                      <div style={{ fontFamily:"var(--mono)", fontSize:8, letterSpacing:".18em", color:"var(--fg3)", textTransform:"uppercase", marginBottom:12 }}>Recursos</div>
                      <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                        {s.links.map((lk,i)=>(
                          <a key={i} href={lk.url} target="_blank" rel="noreferrer" className="link-tag"
                            style={{ padding:"7px 14px", background:`${s.color}08`, border:`1px solid ${s.color}35`, borderRadius:6, color:s.color, fontSize:11, fontFamily:"var(--mono)", letterSpacing:".04em" }}>
                            {lk.label} ↗
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* NOTES TAB */}
              {panel === "notes" && (
                <div className="anim-panel">
                  <div style={{ fontFamily:"var(--mono)", fontSize:8, letterSpacing:".18em", color:"var(--fg3)", textTransform:"uppercase", marginBottom:12 }}>Anotações desta etapa</div>
                  <textarea
                    value={stepNote}
                    onChange={e => saveNote(e.target.value)}
                    placeholder="Escreva suas anotações, links, decisões tomadas, próximos passos..."
                    style={{ width:"100%", minHeight:180, background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:8, padding:"16px 18px", color:"var(--fg2)", fontSize:14, fontFamily:"var(--serif)", fontWeight:300, lineHeight:1.85, transition:"border-color .2s" }}
                  />
                  <div style={{ fontFamily:"var(--mono)", fontSize:9, color:"var(--fg3)", marginTop:6, letterSpacing:".06em" }}>
                    Salvo automaticamente no navegador
                  </div>

                  {/* File upload */}
                  <div style={{ marginTop:28 }}>
                    <div style={{ fontFamily:"var(--mono)", fontSize:8, letterSpacing:".18em", color:"var(--fg3)", textTransform:"uppercase", marginBottom:12 }}>Arquivos anexados ({stepFiles.length})</div>
                    <input ref={fileRef} type="file" multiple style={{ display:"none" }} onChange={handleFileUp}/>
                    <button className="btn-ghost" onClick={() => fileRef.current.click()}
                      style={{ display:"flex", alignItems:"center", gap:7, padding:"9px 16px", background:"var(--bg2)", border:"1px dashed var(--border2)", borderRadius:7, color:"var(--fg3)", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em", cursor:"pointer", marginBottom:14, width:"100%", justifyContent:"center" }}>
                      {Icon.clip} Adicionar arquivo (máx 4 MB por arquivo)
                    </button>
                    {stepFiles.map((f, fi) => (
                      <div key={fi} className="file-row" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 14px", background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:7, marginBottom:6 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, minWidth:0 }}>
                          <span style={{ fontFamily:"var(--mono)", fontSize:9, color:s.color }}>{Icon.clip}</span>
                          <div>
                            <div style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--fg2)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", maxWidth:280 }}>{f.name}</div>
                            <div style={{ fontFamily:"var(--mono)", fontSize:9, color:"var(--fg3)" }}>{(f.size/1024).toFixed(1)} KB</div>
                          </div>
                        </div>
                        <div className="file-actions" style={{ display:"flex", gap:6 }}>
                          <button className="btn-ghost" onClick={() => downloadFile(f)} title="Baixar"
                            style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 9px", background:"transparent", border:"1px solid var(--border)", borderRadius:4, color:"var(--fg3)", fontSize:10, fontFamily:"var(--mono)", cursor:"pointer" }}>
                            {Icon.down}
                          </button>
                          <button className="btn-ghost" onClick={() => removeFile(cur, fi)} title="Remover"
                            style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 9px", background:"transparent", border:"1px solid var(--border)", borderRadius:4, color:"#E08080", fontSize:10, fontFamily:"var(--mono)", cursor:"pointer" }}>
                            {Icon.trash}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div style={{ display:"flex", gap:9, paddingTop:28, borderTop:"1px solid var(--border)", marginTop:panel==="notes"?28:0, flexWrap:"wrap", alignItems:"center" }}>
                {cur > 0 && (
                  <button className="btn-ghost" onClick={() => setCur(cur-1)}
                    style={{ padding:"10px 18px", background:"transparent", border:"1px solid var(--border)", color:"var(--fg3)", borderRadius:6, cursor:"pointer", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em" }}>
                    ← Anterior
                  </button>
                )}
                {cur < STEPS.length-1 ? (
                  <button className="btn-primary" onClick={markDone}
                    style={{ padding:"10px 22px", background:s.color, border:"none", color:"#0C0B09", borderRadius:6, cursor:"pointer", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em", fontWeight:600 }}>
                    Concluir e avançar →
                  </button>
                ) : (
                  <button className="btn-primary" onClick={() => { setDone(p => new Set([...p, cur])); showToast("🎊 Guia concluído!"); }}
                    style={{ padding:"10px 22px", background:"#7EB8C9", border:"none", color:"#0C0B09", borderRadius:6, cursor:"pointer", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em", fontWeight:600 }}>
                    ✦ Concluir guia
                  </button>
                )}
                {!done.has(cur) && cur < STEPS.length-1 && (
                  <button className="btn-ghost" onClick={() => setCur(cur+1)}
                    style={{ padding:"10px 18px", background:"transparent", border:"1px solid var(--border)", color:"var(--fg3)", borderRadius:6, cursor:"pointer", fontSize:11, fontFamily:"var(--mono)", letterSpacing:".06em" }}>
                    Pular →
                  </button>
                )}             
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast" style={{ position:"fixed", bottom:28, left:"50%", transform:"translateX(-50%)", background:"var(--bg3)", border:"1px solid var(--border2)", borderRadius:8, padding:"10px 20px", fontFamily:"var(--mono)", fontSize:11, color:"var(--fg2)", letterSpacing:".06em", zIndex:999, whiteSpace:"nowrap", boxShadow:"0 8px 32px #00000066" }}>
          {toast}
        </div>
      )}
    </div>
  );
}