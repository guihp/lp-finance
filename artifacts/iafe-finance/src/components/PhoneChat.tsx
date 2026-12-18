import { useEffect, useRef, useState } from "react";
import { BatteryFull, Camera, Check, CheckCheck, Mic, Plus, Play, Signal, User, Wifi } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Modelo das mensagens                                                */
/* ------------------------------------------------------------------ */

type Detail = { icon: string; label: string; value: string };

type Item =
  | { id: number; kind: "text"; from: "user" | "bot"; text: string; time: string; read?: boolean }
  | { id: number; kind: "audio"; seconds: number; time: string; read: boolean; bars: number[] }
  | { id: number; kind: "image"; time: string; read: boolean }
  | { id: number; kind: "details"; lines: Detail[]; time: string }
  | { id: number; kind: "link"; time: string };

type NewItem = Item extends infer U ? (U extends { id: number } ? Omit<U, "id"> : never) : never;

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function clock(offsetMin = 0) {
  const d = new Date(Date.now() + offsetMin * 60_000);
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function today() {
  return new Date().toLocaleDateString("pt-BR");
}

/** Forma de onda determinística (parece voz, mas é sempre igual). */
function makeBars(seed: number, n = 30) {
  let x = seed;
  return Array.from({ length: n }, (_, i) => {
    x = (x * 9301 + 49297) % 233280;
    const env = Math.sin((i / (n - 1)) * Math.PI) * 0.55 + 0.45;
    return Math.max(0.18, Math.min(1, (x / 233280) * env + 0.15));
  });
}

const fmtSec = (s: number) => `0:${String(s).padStart(2, "0")}`;

/* ------------------------------------------------------------------ */
/* Peças visuais                                                       */
/* ------------------------------------------------------------------ */

const bubbleBase = "animate-in fade-in slide-in-from-bottom-2 duration-500";

function Ticks({ read }: { read?: boolean }) {
  return read ? (
    <CheckCheck size={12} className="text-[#53bdeb]" />
  ) : (
    <Check size={12} className="text-slate-400" />
  );
}

function Meta({ time, ticks, read }: { time: string; ticks?: boolean; read?: boolean }) {
  return (
    <span className="ml-auto flex items-center gap-0.5 text-[9px] text-slate-400">
      {time}
      {ticks && <Ticks read={read} />}
    </span>
  );
}

function AudioBubble({ it }: { it: Extract<Item, { kind: "audio" }> }) {
  return (
    <div className={`flex justify-end ${bubbleBase}`}>
      <div className="w-[88%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-2 py-1.5 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="relative shrink-0">
            <div className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-slate-300 text-slate-500">
              <User size={20} />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#00a884] text-white ring-2 ring-[#d9fdd3]">
              <Mic size={9} />
            </span>
          </div>
          <Play size={17} fill="#667781" className="shrink-0 text-[#667781]" />
          <div className="flex h-6 flex-1 items-center gap-[2px]">
            <span className="mr-0.5 h-2 w-2 shrink-0 rounded-full bg-[#00a884]" />
            {it.bars.map((h, i) => (
              <span
                key={i}
                className="w-[2px] shrink-0 rounded-full bg-[#8696a0]"
                style={{ height: `${h * 100}%` }}
              />
            ))}
          </div>
        </div>
        <div className="mt-0.5 flex items-center pl-[3.7rem] text-[9px] text-slate-500">
          {fmtSec(it.seconds)}
          <Meta time={it.time} ticks read={it.read} />
        </div>
      </div>
    </div>
  );
}

function Receipt() {
  const rows = [
    ["35", "Óleo", "210,00"],
    ["01", "Filtro óleo", "40,00"],
    ["01", "Filtro comb.", "50,00"],
    ["01", "Aditivo", "35,00"],
  ];
  return (
    <div className="relative grid h-[170px] w-[168px] place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-700 to-slate-900">
      <div className="w-[128px] -rotate-3 rounded-[3px] bg-[#f4ecd8] px-2 py-2 shadow-[0_6px_14px_rgba(0,0,0,.45)]">
        <div className="text-center text-[8px] font-black leading-none tracking-tight text-slate-800">AUTO PEÇAS</div>
        <div className="mt-0.5 text-center text-[5px] leading-none text-slate-500">Troca de óleo e injeção eletrônica</div>
        <div className="mt-1.5 border-y border-slate-400 py-0.5 text-center text-[6px] font-bold tracking-wider text-slate-700">
          ORÇAMENTO
        </div>
        <div className="mt-1 space-y-[3px]">
          {rows.map((r) => (
            <div key={r[1]} className="flex justify-between border-b border-slate-300 pb-[1px] font-serif text-[6px] italic text-slate-700">
              <span>
                {r[0]} {r[1]}
              </span>
              <span>{r[2]}</span>
            </div>
          ))}
          <div className="h-2 border-b border-slate-300" />
          <div className="h-2 border-b border-slate-300" />
        </div>
        <div className="mt-1.5 flex justify-between rounded-[2px] border border-slate-500 px-1 py-[2px] text-[6px] font-bold text-slate-800">
          <span>TOTAL GERAL</span>
          <span className="font-serif italic">R$ 435,00</span>
        </div>
      </div>
    </div>
  );
}

function ImageBubble({ it }: { it: Extract<Item, { kind: "image" }> }) {
  return (
    <div className={`flex justify-end ${bubbleBase}`}>
      <div className="rounded-2xl rounded-tr-sm bg-[#d9fdd3] p-1 shadow-sm">
        <Receipt />
        <div className="flex items-center px-1 pb-0.5 pt-1">
          <Meta time={it.time} ticks read={it.read} />
        </div>
      </div>
    </div>
  );
}

function TextBubble({ it }: { it: Extract<Item, { kind: "text" }> }) {
  const bot = it.from === "bot";
  return (
    <div className={`flex ${bot ? "justify-start" : "justify-end"} ${bubbleBase}`}>
      <div
        className={`max-w-[88%] whitespace-pre-line px-2.5 py-1.5 text-[11.5px] leading-[1.4] text-slate-800 shadow-sm ${
          bot ? "rounded-2xl rounded-tl-sm bg-white" : "rounded-2xl rounded-tr-sm bg-[#d9fdd3]"
        }`}
      >
        {it.text}
        <div className="mt-0.5 flex">
          <Meta time={it.time} ticks={!bot} read={it.read} />
        </div>
      </div>
    </div>
  );
}

function DetailsBubble({ it }: { it: Extract<Item, { kind: "details" }> }) {
  return (
    <div className={`flex justify-start ${bubbleBase}`}>
      <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-2.5 py-1.5 text-[11px] leading-[1.5] text-slate-800 shadow-sm">
        {it.lines.map((l) => (
          <div key={l.label}>
            <span className="mr-1">{l.icon}</span>
            {l.label}: {l.value}
          </div>
        ))}
        <div className="flex">
          <Meta time={it.time} />
        </div>
      </div>
    </div>
  );
}

function LinkBubble({ it }: { it: Extract<Item, { kind: "link" }> }) {
  return (
    <div className={`flex justify-start ${bubbleBase}`}>
      <div className="rounded-2xl rounded-tl-sm bg-white px-2.5 py-1.5 text-[10.5px] shadow-sm">
        <span className="mr-1">🔗</span>
        <span className="font-mono text-[#027eb5] underline underline-offset-2">https://financas.iafeoficial.com</span>
        <div className="flex">
          <Meta time={it.time} />
        </div>
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex justify-start">
      <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-white px-3.5 py-3 shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-slate-400"
            style={{ animation: "blink 1.2s infinite", animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/** Barra de baixo: normal ou "gravando áudio". */
function InputBar({ recording }: { recording: number | null }) {
  if (recording !== null) {
    return (
      <div className="flex items-center gap-2 bg-[#f0f0f0] px-2.5 py-2.5">
        <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2 text-[11px] text-slate-600">
          <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-red-500" />
          <span className="w-7 shrink-0 font-semibold tabular-nums">{fmtSec(recording)}</span>
          <div className="flex h-4 flex-1 items-center gap-[2px] overflow-hidden">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="w-[2px] shrink-0 rounded-full bg-slate-400"
                style={{ height: `${30 + ((i * 37 + recording * 53) % 70)}%`, transition: "height .3s" }}
              />
            ))}
          </div>
          <span className="shrink-0 text-[9px] text-slate-400">‹ cancelar</span>
        </div>
        <div className="relative grid h-9 w-9 place-items-center rounded-full bg-[#00a884] text-white">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#00a884]/50" />
          <Mic size={16} className="relative" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 bg-[#f0f0f0] px-2.5 py-2.5">
      <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2 text-[11px] text-slate-400">
        <Plus size={14} /> <span className="flex-1">Mensagem</span> <Camera size={14} />
      </div>
      <div className="grid h-9 w-9 place-items-center rounded-full bg-[#00a884] text-white">
        <Mic size={16} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Telefone                                                            */
/* ------------------------------------------------------------------ */

export default function PhoneChat({ onCategorize }: { onCategorize?: (label: string | null) => void }) {
  const onCatRef = useRef(onCategorize);
  onCatRef.current = onCategorize;
  const [items, setItems] = useState<Item[]>([]);
  const [typing, setTyping] = useState(false);
  const [recording, setRecording] = useState<number | null>(null);
  const [fading, setFading] = useState(false);
  const idRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const alive = () => !cancelled;
    const next = () => ++idRef.current;
    let t = 0; // minutos de relógio simulado

    const push = (it: NewItem) => setItems((prev) => [...prev, { ...it, id: next() } as Item]);
    const markRead = () =>
      setItems((prev) => {
        const c = [...prev];
        for (let i = c.length - 1; i >= 0; i--) {
          const it = c[i];
          if (it.kind === "audio" || it.kind === "image" || (it.kind === "text" && it.from === "user")) {
            c[i] = { ...it, read: true } as Item;
            break;
          }
        }
        return c;
      });

    const userText = async (text: string) => {
      t += 1;
      push({ kind: "text", from: "user", text, time: clock(t) });
      await sleep(900);
    };

    const userAudio = async (seconds: number, seed: number) => {
      setRecording(0);
      for (let s = 1; s <= seconds; s++) {
        await sleep(430);
        if (!alive()) return;
        setRecording(s);
      }
      await sleep(350);
      setRecording(null);
      t += 1;
      push({ kind: "audio", seconds, time: clock(t), read: false, bars: makeBars(seed) });
      await sleep(900);
    };

    const userImage = async () => {
      await sleep(500);
      t += 1;
      push({ kind: "image", time: clock(t), read: false });
      await sleep(1000);
    };

    const botConfirm = async (lines: Detail[]) => {
      markRead();
      setTyping(true);
      await sleep(1500);
      if (!alive()) return;
      setTyping(false);
      t += 1;
      push({ kind: "text", from: "bot", text: "Novo lançamento financeiro registrado com sucesso! ✅", time: clock(t) });
      await sleep(550);
      push({ kind: "details", lines, time: clock(t) });
      onCatRef.current?.(`${lines[0].value} → ${lines[3].value}`);
      await sleep(550);
      push({ kind: "link", time: clock(t) });
    };

    const botText = async (text: string) => {
      markRead();
      setTyping(true);
      await sleep(1400);
      if (!alive()) return;
      setTyping(false);
      t += 1;
      push({ kind: "text", from: "bot", text, time: clock(t) });
    };

    const d = (icon: string, label: string, value: string): Detail => ({ icon, label, value });

    const scenarios: Array<() => Promise<void>> = [
      // 1) áudio
      async () => {
        await userAudio(6, 7);
        await botConfirm([
          d("💳", "Título", "Água de coco"),
          d("💰", "Valor", "R$ 8,00"),
          d("📝", "Tipo", "Despesa"),
          d("📂", "Categoria", "Bebidas"),
          d("🏦", "Conta", "Nubank"),
          d("📅", "Data de transação", today()),
        ]);
      },
      // 2) foto da nota
      async () => {
        await userImage();
        await botConfirm([
          d("💳", "Título", "Manutenção veicular"),
          d("💰", "Valor", "R$ 435,00"),
          d("📝", "Tipo", "Despesa"),
          d("📂", "Categoria", "Manutenção do Veículo"),
          d("🏦", "Conta", "Banco do Brasil"),
          d("📅", "Data de transação", today()),
        ]);
      },
      // 3) texto
      async () => {
        await userText("Paguei 200,00 conta de luz, boleto, PicPay");
        await botConfirm([
          d("💳", "Título", "Conta de luz"),
          d("💰", "Valor", "R$ 200,00"),
          d("📝", "Tipo", "Despesa"),
          d("📂", "Categoria", "Energia Elétrica"),
          d("🏦", "Conta", "PicPay"),
          d("📅", "Data de transação", today()),
        ]);
      },
      // 4) consulta de saldo
      async () => {
        await userText("Féh, qual meu saldo atual?");
        await botText("📊 Seu resumo financeiro:\n\n💰 Saldo: R$ 3.865,15\n📈 Receitas: R$ 5.200,00\n📉 Despesas: R$ 1.334,85\n\nVocê está no positivo este mês! 🎉");
      },
    ];

    (async () => {
      let i = 0;
      while (alive()) {
        t = 0;
        await sleep(700);
        await scenarios[i % scenarios.length]();
        if (!alive()) return;
        await sleep(3400);
        setFading(true);
        await sleep(450);
        setItems([]);
        onCatRef.current?.(null);
        setTyping(false);
        setFading(false);
        i++;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // mantém a conversa "rolando" para a última mensagem
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [items, typing]);

  return (
    <div className="relative mx-auto w-[286px] rounded-[3rem] bg-slate-900 p-[9px] shadow-[0_40px_80px_-20px_rgba(59,21,96,.55)] ring-1 ring-white/10">
      <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[2.4rem] bg-[#efeae2]">
        <div className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />

        <div className="flex items-center justify-between bg-[#075e54] px-6 pb-1 pt-3 text-[10px] font-semibold text-white">
          <span>{clock()}</span>
          <span className="flex items-center gap-1">
            <Signal size={11} /> <Wifi size={11} /> <BatteryFull size={13} />
          </span>
        </div>

        <div className="flex items-center gap-2.5 bg-[#075e54] px-3.5 pb-3 pt-2.5 text-white">
          <div className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-brand-600 ring-2 ring-white/30">
            <img src="/feh-agente.png" alt="" className="h-full w-full object-cover object-top" />
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-bold">Féh · IAFÉ Finance</div>
            <div className="text-[10px] text-white/75">{typing ? "digitando…" : "online"}</div>
          </div>
        </div>

        <div
          ref={scrollRef}
          className={`flex flex-1 flex-col justify-end gap-1.5 overflow-hidden px-2.5 pb-3 transition-opacity duration-500 ${
            fading ? "opacity-0" : "opacity-100"
          }`}
        >
          {items.map((it) => {
            switch (it.kind) {
              case "audio":
                return <AudioBubble key={it.id} it={it} />;
              case "image":
                return <ImageBubble key={it.id} it={it} />;
              case "details":
                return <DetailsBubble key={it.id} it={it} />;
              case "link":
                return <LinkBubble key={it.id} it={it} />;
              default:
                return <TextBubble key={it.id} it={it} />;
            }
          })}
          {typing && <Typing />}
        </div>

        <InputBar recording={recording} />
        <div className="bg-[#f0f0f0] pb-2 pt-0.5">
          <div className="mx-auto h-1 w-24 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  );
}
