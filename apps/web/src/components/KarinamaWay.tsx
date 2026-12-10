import type { ReactNode } from "react";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import styles from "./KarinamaWay.module.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--kn-font-display",
});
const body = Source_Sans_3({ subsets: ["latin"], variable: "--kn-font-body" });

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const HammerOnVessel = (
  <Icon>
    {/* vessel */}
    <path d="M17 33h22M20 33c0 3 1 4 2 5-7 3-10 7-10 12 0 7 7 10 16 10s16-3 16-10c0-5-3-9-10-12 1-1 2-2 2-5" />
    <path d="M13 48c4 3 26 3 30 0" />
    {/* hammer marks */}
    <path d="M20 53h.1M28 54h.1M36 53h.1" strokeWidth="3" />
    {/* hammer */}
    <path d="M35 13l9-9 8 8-9 9zM47.5 16.5L60 29" />
    {/* strike */}
    <path d="M32 24l-5-2M35 27l-2 3M31 19l-2-5" />
  </Icon>
);

const HandsHoldingPot = (
  <Icon>
    {/* pot */}
    <path d="M25 10h14M27 10c0 3 1 4 2 5-6 2-9 6-9 11 0 7 5 11 12 11s12-4 12-11c0-5-3-9-9-11 1-1 2-2 2-5" />
    <path d="M21 25c5 3 17 3 22 0" />
    {/* left hand */}
    <path d="M6 33c0 9 2 13 7 17l5 5v5M6 33c0-3 5-3 5 0v8l7 5c2 2 4 2 5 0s0-4-2-5l-6-6M30 60v-8c0-3-2-5-5-7" />
    {/* right hand */}
    <path d="M58 33c0 9-2 13-7 17l-5 5v5M58 33c0-3-5-3-5 0v8l-7 5c-2 2-4 2-5 0s0-4 2-5l6-6M34 60v-8c0-3 2-5 5-7" />
  </Icon>
);

const LeafAndStone = (
  <Icon>
    {/* stones */}
    <path d="M8 52c0-5 9-8 22-8s22 3 22 8-9 8-22 8-22-3-22-8z" />
    <path d="M14 38c1-5 8-7 16-7 9 0 14 3 14 7s-6 6-15 6-16-2-15-6z" />
    {/* leaf */}
    <path d="M33 31c-3-13 6-24 23-26 2 16-8 27-23 26z" />
    <path d="M33 31c5-8 10-13 17-19M40 22l-1-7M43 19h7" />
  </Icon>
);

const HAND =
  "M20 60v-8L9 40c-3-4 1-7 4-4l7 7V13c0-4 6-4 6 0v17-22c0-4 6-4 6 0v22-19c0-4 6-4 6 0v20-13c0-4 6-4 6 0v24c0 7-2 10-5 13v5";

const AdultAndChildHands = (
  <Icon>
    {/* adult's hand */}
    <path d={HAND} transform="translate(-4 2) scale(0.98)" />
    {/* child's hand */}
    <path d={HAND} transform="translate(38 28) scale(0.55)" strokeWidth="3.2" />
  </Icon>
);

const VALUES = [
  {
    title: "Shaped by Hand, Not by Hurry",
    line: "Made at the pace good work needs.",
    icon: HammerOnVessel,
  },
  {
    title: "Every Piece Has a Maker",
    line: "We tell you who made it, and where.",
    icon: HandsHoldingPot,
  },
  {
    title: "True to Its Material",
    line: "Honest metal, wood, clay and stone.",
    icon: LeafAndStone,
  },
  {
    title: "Made to Be Passed On",
    line: "Used today, treasured tomorrow.",
    icon: AdultAndChildHands,
  },
];

export default function KarinamaWay() {
  return (
    <section
      className={`${display.variable} ${body.variable} ${styles.section}`}
      aria-labelledby="karinama-way-title"
    >
      <header className={styles.header}>
        <p className={styles.script} lang="hi">कारी-नामा</p>
        <h2 id="karinama-way-title" className={styles.heading}>The Karinama Way</h2>
        <p className={styles.sub}>A chronicle of Indian hands</p>
      </header>

      <ul className={styles.grid}>
        {VALUES.map((v) => (
          <li key={v.title} className={styles.card}>
            <span className={styles.medallion}>{v.icon}</span>
            <h3 className={styles.title}>{v.title}</h3>
            <p className={styles.line}>{v.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}