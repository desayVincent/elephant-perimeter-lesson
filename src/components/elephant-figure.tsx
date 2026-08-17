import { useId } from "react";

export type Highlight =
  | "none"
  | "perimeter"
  | "ignore"
  | "five"
  | "walk"
  | "verticals";

type Props = {
  highlight?: Highlight;
  walking?: boolean;
  className?: string;
};

/**
 * Crop is public/elephant-crop.png, cut from the original at (268, 74).
 * Coordinates below are in that crop's pixel space (214 × 132).
 */
const W = 214;
const H = 132;

const PT = {
  top: 9,
  chin: 58,
  tailArm: 44,
  tailTip: 67,
  belly: 82,
  trunkTip: 103,
  foot: 124,
  left: 12,
  trunkR: 25,
  frontL: 46,
  frontR: 75,
  rearL: 160,
  bodyR: 187,
  tailL: 197,
  tailR: 203,
};

/** Clockwise outer silhouette: nose, two legs, hanging tail. Toes omitted (see lesson). */
export const OUTER = [
  `M ${PT.left} ${PT.top}`,
  `H ${PT.tailR}`,
  `V ${PT.tailTip}`,
  `H ${PT.tailL}`,
  `V ${PT.tailArm}`,
  `H ${PT.bodyR}`,
  `V ${PT.foot}`,
  `H ${PT.rearL}`,
  `V ${PT.belly}`,
  `H ${PT.frontR}`,
  `V ${PT.foot}`,
  `H ${PT.frontL}`,
  `V ${PT.chin}`,
  `H ${PT.trunkR}`,
  `V ${PT.trunkTip}`,
  `H ${PT.left}`,
  "Z",
].join(" ");

const FIVES = [
  {
    x1: PT.left,
    y1: PT.top,
    x2: PT.tailR,
    y2: PT.top,
    label: "背 W",
    lx: 96,
    ly: 7,
    fill: "#b8860b",
  },
  {
    x1: PT.left,
    y1: PT.top,
    x2: PT.left,
    y2: PT.trunkTip,
    label: "头+鼻 P",
    lx: 1,
    ly: 56,
    fill: "#c24f1f",
  },
  {
    x1: PT.frontL,
    y1: PT.chin,
    x2: PT.frontL,
    y2: PT.foot,
    label: "下巴到脚 F",
    lx: 28,
    ly: 92,
    fill: "#2d5f7c",
  },
  {
    x1: PT.frontR,
    y1: PT.belly,
    x2: PT.frontR,
    y2: PT.foot,
    label: "腿高 L",
    lx: 78,
    ly: 108,
    fill: "#2b6a48",
  },
  {
    x1: PT.tailL,
    y1: PT.tailArm,
    x2: PT.tailL,
    y2: PT.tailTip,
    label: "尾内侧 T",
    lx: 168,
    ly: 40,
    fill: "#7a3ea1",
  },
] as const;

const VERTICALS = {
  nose: [
    { x1: PT.left, y1: PT.chin, x2: PT.left, y2: PT.trunkTip },
    { x1: PT.trunkR, y1: PT.chin, x2: PT.trunkR, y2: PT.trunkTip },
  ],
  body: [
    { x1: PT.left, y1: PT.top, x2: PT.left, y2: PT.chin },
    { x1: PT.frontL, y1: PT.chin, x2: PT.frontL, y2: PT.belly },
    { x1: PT.tailR, y1: PT.top, x2: PT.tailR, y2: PT.tailArm },
    { x1: PT.bodyR, y1: PT.tailArm, x2: PT.bodyR, y2: PT.belly },
  ],
  legs: [
    { x1: PT.frontL, y1: PT.belly, x2: PT.frontL, y2: PT.foot },
    { x1: PT.frontR, y1: PT.belly, x2: PT.frontR, y2: PT.foot },
    { x1: PT.rearL, y1: PT.belly, x2: PT.rearL, y2: PT.foot },
    { x1: PT.bodyR, y1: PT.belly, x2: PT.bodyR, y2: PT.foot },
  ],
  tail: [
    { x1: PT.tailL, y1: PT.tailArm, x2: PT.tailL, y2: PT.tailTip },
    { x1: PT.tailR, y1: PT.tailArm, x2: PT.tailR, y2: PT.tailTip },
  ],
};

export function ElephantFigure({
  highlight = "none",
  walking = false,
  className,
}: Props) {
  const uid = useId();
  const showFive = highlight === "five";
  const showIgnore = highlight === "ignore";
  const showPerim = highlight === "perimeter" || highlight === "walk";
  const showVerts = highlight === "verticals";

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="希望杯原题大象：左边鼻子下垂，右边尾巴下垂，两只脚"
    >
      <defs>
        <pattern
          id={`${uid}-grid`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path d="M10 0H0V10" fill="none" stroke="#e4d6bb" strokeWidth="0.6" />
        </pattern>
      </defs>

      <rect width={W} height={H} fill={`url(#${uid}-grid)`} />

      <image
        href="/elephant-crop.png"
        x="0"
        y="0"
        width={W}
        height={H}
        preserveAspectRatio="none"
      />

      <path
        d={OUTER}
        fill="none"
        stroke={showPerim || walking ? "#c24f1f" : "transparent"}
        strokeWidth={showPerim || walking ? 2.2 : 0}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {walking ? (
        <path
          d={OUTER}
          fill="none"
          stroke="#d9a11b"
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={100}
          className="elephant-walk"
        />
      ) : null}

      {showIgnore ? (
        <>
          <ellipse
            cx="48"
            cy="38"
            rx="22"
            ry="18"
            fill="none"
            stroke="#2d5f7c"
            strokeWidth="1.8"
            strokeDasharray="3 2"
          />
          <circle
            cx="32"
            cy="32"
            r="6"
            fill="none"
            stroke="#2d5f7c"
            strokeWidth="1.8"
            strokeDasharray="2 2"
          />
          <Label x={58} y={24} fill="#2d5f7c">
            耳朵·眼睛在里面
          </Label>
        </>
      ) : null}

      {showFive
        ? FIVES.map((s) => (
            <g key={s.label}>
              <line
                x1={s.x1}
                y1={s.y1}
                x2={s.x2}
                y2={s.y2}
                stroke={s.fill}
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <Label x={s.lx} y={s.ly} fill={s.fill}>
                {s.label}
              </Label>
            </g>
          ))
        : null}

      {showVerts ? (
        <>
          {VERTICALS.body.map((s, i) => (
            <line key={`b${i}`} {...s} stroke="#2d5f7c" strokeWidth="3.2" strokeLinecap="round" />
          ))}
          {VERTICALS.nose.map((s, i) => (
            <line key={`n${i}`} {...s} stroke="#c24f1f" strokeWidth="3.2" strokeLinecap="round" />
          ))}
          {VERTICALS.legs.map((s, i) => (
            <line key={`l${i}`} {...s} stroke="#2b6a48" strokeWidth="3.2" strokeLinecap="round" />
          ))}
          {VERTICALS.tail.map((s, i) => (
            <line key={`t${i}`} {...s} stroke="#7a3ea1" strokeWidth="3.2" strokeLinecap="round" />
          ))}
          <Label x={1} y={36} fill="#2d5f7c">
            头
          </Label>
          <Label x={1} y={84} fill="#c24f1f">
            鼻 N
          </Label>
          <Label x={28} y={72} fill="#2d5f7c">
            胸口
          </Label>
          <Label x={80} y={112} fill="#2b6a48">
            4 段腿 L
          </Label>
          <Label x={168} y={62} fill="#7a3ea1">
            2 段尾 T
          </Label>
        </>
      ) : null}

      <style>{`
        .elephant-walk {
          stroke-dasharray: 16 84;
          animation: walk-dash 3.8s linear infinite;
        }
        @keyframes walk-dash {
          to { stroke-dashoffset: -100; }
        }
        @media (prefers-reduced-motion: reduce) {
          .elephant-walk { animation: none; stroke-dasharray: none; }
        }
      `}</style>
    </svg>
  );
}

function Label({
  x,
  y,
  fill,
  children,
}: {
  x: number;
  y: number;
  fill: string;
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize="8"
      fontWeight="700"
      fontFamily="Noto Sans SC, sans-serif"
    >
      {children}
    </text>
  );
}
