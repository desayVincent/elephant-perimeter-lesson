import { useMemo, useState, type ReactNode } from "react";
import {
  Check,
  Footprints,
  Lightbulb,
  Ruler,
  EyeOff,
  Pencil,
  X,
} from "lucide-react";
import { ElephantFigure, type Highlight } from "@/components/elephant-figure";

const STEPS = [
  { id: "q", label: "原题" },
  { id: "walk", label: "绕一圈" },
  { id: "skip", label: "不用量" },
  { id: "five", label: "就这5条" },
  { id: "why", label: "为什么" },
  { id: "try", label: "练一练" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

const QUIZ = [
  { id: "back", label: "大象的背（最上边长横线）", good: true },
  { id: "noseLeft", label: "左边从头顶到鼻尖的长竖线", good: true },
  { id: "chinFoot", label: "从下巴到前脚底的竖线", good: true },
  { id: "leg", label: "任意一条腿高（肚皮到脚）", good: true },
  { id: "tailIn", label: "尾巴和身体之间那条短竖线", good: true },
  { id: "ear", label: "耳朵的斜边", good: false, why: "耳朵画在身体里面，不算外轮廓。" },
  { id: "eye", label: "眼睛的圆周", good: false, why: "眼睛在图案里面，走一圈用不到它。" },
  { id: "tailBot", label: "尾巴尖底下那一小段横线", good: false, why: "横线都能和背拼在一起，不用单独量。" },
] as const;

export function LessonPage() {
  const [step, setStep] = useState<StepId>("q");
  const [w, setW] = useState(20);
  const [p, setP] = useState(10);
  const [f, setF] = useState(8);
  const [l, setL] = useState(5);
  const [t, setT] = useState(3);
  const [picked, setPicked] = useState<string[]>([]);

  const perimeter = 2 * (w + p + f + l + t);
  const highlight = useMemo<Highlight>(() => {
    if (step === "walk") return "walk";
    if (step === "skip") return "ignore";
    if (step === "five" || step === "try") return "five";
    if (step === "why") return "verticals";
    return "none";
  }, [step]);

  const goodPicks = picked.filter((id) => QUIZ.find((q) => q.id === id)?.good);
  const badPicks = picked.filter((id) => !QUIZ.find((q) => q.id === id)?.good);
  const quizDone = goodPicks.length === 5 && badPicks.length === 0;

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="border-b border-line bg-card/80 px-4 py-5 backdrop-blur-sm md:px-8">
        <p className="text-sm font-medium tracking-wide text-clay">
          希望杯 · 给小朋友的周长课
        </p>
        <h1 className="mt-1 max-w-3xl text-3xl text-ink md:text-4xl">
          大象图案的周长：鼻子和尾巴都要算
        </h1>
        <p className="mt-2 max-w-2xl text-ink-soft">
          左边是鼻子，右边是尾巴，中间两只脚。大轮廓要量 5 条边。
        </p>
      </header>

      <nav
        aria-label="讲解步骤"
        className="sticky top-0 z-20 flex gap-2 overflow-x-auto border-b border-line bg-paper/95 px-4 py-3 backdrop-blur md:px-8"
      >
        {STEPS.map((s, i) => {
          const active = s.id === step;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={
                "flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors " +
                (active
                  ? "bg-ink text-card"
                  : "bg-card text-ink-soft hover:bg-paper-deep")
              }
            >
              <span className="tabular-nums opacity-70">{i + 1}</span>
              {s.label}
            </button>
          );
        })}
      </nav>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:px-8 md:py-8">
        <section className="rounded-lg bg-card p-3 shadow-(--shadow-card) md:p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl">原题大象</h2>
            <p className="text-sm text-muted">
              {step === "five" || step === "try"
                ? "黄背 · 橙头鼻 · 蓝下巴到脚 · 绿腿 · 紫尾巴"
                : step === "skip"
                  ? "虚线圈住的是内部花纹，不量"
                  : step === "why"
                    ? "蓝=身子B，橙=鼻子N，绿=腿L，紫=尾巴T"
                    : "照片就是原题里的象"}
            </p>
          </div>
          <ElephantFigure
            highlight={highlight}
            walking={step === "walk"}
            className="h-auto w-full rounded-md bg-paper-deep/40"
          />
          <p className="mt-3 text-sm text-muted">完整原题（含题干）</p>
          <img
            src="/elephant-problem.png"
            alt="希望杯原题中的大象图案"
            className="mt-2 max-h-40 w-full rounded-md bg-card object-contain outline outline-1 -outline-offset-1 outline-ink/10"
          />
        </section>

        <section className="space-y-4">
          {step === "q" ? <StepQuestion /> : null}
          {step === "walk" ? <StepWalk /> : null}
          {step === "skip" ? <StepSkip /> : null}
          {step === "five" ? <StepFive /> : null}
          {step === "why" ? <StepWhy /> : null}
          {step === "try" ? (
            <StepTry
              w={w}
              p={p}
              f={f}
              l={l}
              t={t}
              setW={setW}
              setP={setP}
              setF={setF}
              setL={setL}
              setT={setT}
              perimeter={perimeter}
              picked={picked}
              setPicked={setPicked}
              quizDone={quizDone}
              badPicks={badPicks}
            />
          ) : null}

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              disabled={step === "q"}
              onClick={() => {
                const i = STEPS.findIndex((s) => s.id === step);
                if (i > 0) setStep(STEPS[i - 1].id);
              }}
              className="min-h-11 rounded-md bg-card px-4 py-2 text-sm font-medium text-ink-soft shadow-(--shadow-card) disabled:opacity-40"
            >
              上一步
            </button>
            <button
              type="button"
              disabled={step === "try"}
              onClick={() => {
                const i = STEPS.findIndex((s) => s.id === step);
                if (i < STEPS.length - 1) setStep(STEPS[i + 1].id);
              }}
              className="min-h-11 rounded-md bg-leaf px-4 py-2 text-sm font-medium text-card shadow-(--shadow-card) disabled:opacity-40"
            >
              下一步
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function Card({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg bg-card p-5 shadow-(--shadow-card)">
      <div className="mb-3 flex items-center gap-2 text-leaf">
        {icon}
        <h2 className="text-xl text-ink">{title}</h2>
      </div>
      <div className="space-y-3 text-[15px] leading-relaxed text-ink-soft">
        {children}
      </div>
    </div>
  );
}

function StepQuestion() {
  return (
    <Card icon={<Pencil className="size-5" />} title="题目在问什么">
      <p>
        「至少给出图中 <strong className="text-clay">______</strong>{" "}
        条线段的长，就能算出大象图案的周长。」
      </p>
      <p>
        周长 = 沿着大象<strong className="text-ink">最外面一圈</strong>
        走回来，走过的路有多长。
      </p>
      <p>
        先看清楚这只象：
        <strong className="text-ink">左边垂下来的是鼻子</strong>，
        <strong className="text-ink">右边细细垂下来的是尾巴</strong>，
        中间是两只脚。不是三条腿。
      </p>
      <p className="rounded-md bg-sun-soft px-3 py-2 text-ink">
        大轮廓要量 <strong>5</strong> 条。脚趾上那些小小的缺口如果也算，还要再加「缺口有多深」。
      </p>
    </Card>
  );
}

function StepWalk() {
  return (
    <Card icon={<Footprints className="size-5" />} title="先假装自己是一只蚂蚁">
      <p>从大象背上出发，紧贴外轮廓走一圈。黄线就是蚂蚁的路。</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>先走完长长的背，拐到尾巴尖，再从尾巴内侧绕回来。</li>
        <li>两只脚：每只都要走下去，再走上来。</li>
        <li>绕过肚皮，来到下巴，再沿着鼻子走下去、走上来。</li>
      </ul>
      <p>鼻子比腿短，尾巴也比腿短，所以它们不能当成第三条腿。</p>
    </Card>
  );
}

function StepSkip() {
  return (
    <Card icon={<EyeOff className="size-5" />} title="这些线，一本尺都不用动">
      <p>图上有些线只是画在大象身上的花纹，蚂蚁绕圈时走不到：</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong className="text-sky">眼睛</strong>：在脑袋里面。
        </li>
        <li>
          <strong className="text-sky">耳朵</strong>
          ：贴在头上，尖尖伸进身体里，不是外轮廓。
        </li>
      </ul>
      <p>
        还有一些外边量了也浪费：尾巴尖的横线、鼻子尖的横线、两脚之间的肚皮、每只脚的宽度。它们左右一拼，刚好等于背上那条长横线。
      </p>
    </Card>
  );
}

function StepFive() {
  return (
    <Card icon={<Ruler className="size-5" />} title="就量这五条">
      <ol className="space-y-2">
        <li className="rounded-md bg-sun-soft px-3 py-2">
          <strong className="text-sun">① 背 W</strong>
          <span className="mt-1 block">最上边长横线：头顶一直到尾巴最右边。</span>
        </li>
        <li className="rounded-md bg-clay-soft px-3 py-2">
          <strong className="text-clay">② 头+鼻 P</strong>
          <span className="mt-1 block">左边那条长竖线：从头顶量到鼻尖。</span>
        </li>
        <li className="rounded-md bg-sky-soft px-3 py-2">
          <strong className="text-sky">③ 下巴到脚 F</strong>
          <span className="mt-1 block">
            鼻子右边、前脚左边：从下巴一直量到前脚底。比腿更长，因为还含着胸口。
          </span>
        </li>
        <li className="rounded-md bg-leaf-soft px-3 py-2">
          <strong className="text-leaf">④ 腿高 L</strong>
          <span className="mt-1 block">从肚皮量到脚底。两只脚一样高，量一只就够。</span>
        </li>
        <li className="rounded-md bg-plum-soft px-3 py-2">
          <strong className="text-plum">⑤ 尾内侧 T</strong>
          <span className="mt-1 block">
            尾巴和身体之间那条短竖线：尾巴自己多垂下来的那一截。
          </span>
        </li>
      </ol>
      <p className="rounded-md bg-paper-deep/60 px-3 py-2 text-ink">
        量这 5 条就够算出周长。
        <br />
        <span className="text-sm text-ink-soft">
          但图上只有一条 P，没有另一条一样长的。下一步看真正和谁配对。
        </span>
      </p>
    </Card>
  );
}

function StepWhy() {
  return (
    <Card icon={<Lightbulb className="size-5" />} title="P 没有另一条一样长的">
      <p>
        左边从头顶到鼻尖是 <strong className="text-ink">P</strong>
        ，整张图只有这一条。不能写成「2P 成对」。
      </p>
      <p>要把 P 和 F 拆开，才能看到谁和谁一样长：</p>
      <p className="rounded-md bg-clay-soft px-3 py-2 text-ink">
        P = 头高 + 鼻子 N
        <br />
        F = 胸口 + 腿高 L
        <br />
        头高 + 胸口 = 身子高 B
      </p>
      <p>左边图按真正成对的部位涂色，请数：</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong className="text-clay">橙色 2 段 N</strong>
          ：鼻子左边、鼻子右边，一样长。
        </li>
        <li>
          <strong className="text-leaf">绿色 4 段 L</strong>
          ：两只脚，每只都是下去再上来。
        </li>
        <li>
          <strong className="text-plum">紫色 2 段 T</strong>
          ：尾巴内侧，和尾巴外侧多垂下来的那截，一样长。
        </li>
        <li>
          <strong className="text-sky">蓝色拼成 2 段 B</strong>
          ：左边「头 + 胸口」，右边「尾巴贴着身体的上半截 + 腋下到肚皮」，两边都等于身子高。
        </li>
      </ul>
      <p className="rounded-md bg-paper-deep/60 px-3 py-2 text-ink">
        竖线总和 = 2B + 4L + 2N + 2T
        <br />
        横线总和 = 2W
        <br />
        周长 = 2W + 2B + 4L + 2N + 2T
      </p>
      <p>
        把拆开的式子代回去：
        <strong className="text-ink"> P + F = B + N + L</strong>，
        所以
      </p>
      <p className="rounded-md bg-leaf-soft px-3 py-2 text-ink">
        2(W + P + F + L + T) = 2W + 2B + 4L + 2N + 2T
      </p>
      <p>
        右边才是配对。左边的 2P 只是把「头+鼻」捆在一起写，
        <strong className="text-ink">不是图上有两条 P</strong>。
      </p>
    </Card>
  );
}

function StepTry({
  w,
  p,
  f,
  l,
  t,
  setW,
  setP,
  setF,
  setL,
  setT,
  perimeter,
  picked,
  setPicked,
  quizDone,
  badPicks,
}: {
  w: number;
  p: number;
  f: number;
  l: number;
  t: number;
  setW: (n: number) => void;
  setP: (n: number) => void;
  setF: (n: number) => void;
  setL: (n: number) => void;
  setT: (n: number) => void;
  perimeter: number;
  picked: string[];
  setPicked: (ids: string[]) => void;
  quizDone: boolean;
  badPicks: string[];
}) {
  return (
    <div className="space-y-4">
      <Card icon={<Ruler className="size-5" />} title="填五个数，算出周长">
        <NumberField label="背 W" value={w} onChange={setW} tint="sun" />
        <NumberField label="头+鼻 P" value={p} onChange={setP} tint="clay" />
        <NumberField label="下巴到脚 F" value={f} onChange={setF} tint="sky" />
        <NumberField label="腿高 L" value={l} onChange={setL} tint="leaf" />
        <NumberField label="尾内侧 T" value={t} onChange={setT} tint="plum" />
        <p className="rounded-md bg-ink px-3 py-3 text-card">
          2 × ({w} + {p} + {f} + {l} + {t}) ={" "}
          <strong className="text-xl tabular-nums">{perimeter}</strong>
          <span className="mt-1 block text-sm text-card/70">
            这是用组合尺算。配对写法是 2W+2B+4L+2N+2T，两个式子相等。
          </span>
        </p>
      </Card>

      <Card icon={<Check className="size-5" />} title="小测验：点出那五条">
        <p>选出能量出周长的 5 条。点错了会告诉你为什么。</p>
        <ul className="space-y-2">
          {QUIZ.map((item) => {
            const on = picked.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setPicked(
                      on
                        ? picked.filter((x) => x !== item.id)
                        : [...picked, item.id],
                    );
                  }}
                  className={
                    "flex min-h-11 w-full items-start gap-3 rounded-md px-3 py-2 text-left text-sm " +
                    (on
                      ? item.good
                        ? "bg-leaf-soft text-ink"
                        : "bg-clay-soft text-ink"
                      : "bg-paper-deep/50 text-ink-soft")
                  }
                >
                  <span className="mt-0.5">
                    {on ? (
                      item.good ? (
                        <Check className="size-4 text-leaf" />
                      ) : (
                        <X className="size-4 text-clay" />
                      )
                    ) : (
                      <span className="block size-4 rounded-sm border border-line" />
                    )}
                  </span>
                  <span>
                    {item.label}
                    {on && !item.good ? (
                      <span className="mt-1 block text-clay">{item.why}</span>
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {quizDone ? (
          <p className="rounded-md bg-leaf-soft px-3 py-2 text-leaf">
            选对了。背、头+鼻、下巴到脚、腿高、尾内侧，刚好 5 条。
          </p>
        ) : badPicks.length > 0 ? (
          <p className="text-sm text-clay">把打叉的取消，再找对的 5 条。</p>
        ) : (
          <p className="text-sm text-muted">已选 {picked.length} 条。</p>
        )}
      </Card>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  tint,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  tint: "sun" | "clay" | "leaf" | "sky" | "plum";
}) {
  const bg =
    tint === "sun"
      ? "bg-sun-soft"
      : tint === "clay"
        ? "bg-clay-soft"
        : tint === "leaf"
          ? "bg-leaf-soft"
          : tint === "sky"
            ? "bg-sky-soft"
            : "bg-plum-soft";
  return (
    <label className={`flex items-center justify-between gap-3 rounded-md ${bg} px-3 py-2`}>
      <span className="font-medium text-ink">{label}</span>
      <input
        type="number"
        min={1}
        max={99}
        value={value}
        onChange={(e) => onChange(Math.max(1, Number(e.target.value) || 1))}
        className="h-11 w-24 rounded-md border-0 bg-card px-3 text-right tabular-nums text-ink outline-none ring-1 ring-line focus:ring-2 focus:ring-leaf"
      />
    </label>
  );
}
