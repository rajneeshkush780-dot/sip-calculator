import type { Metadata } from "next";
import Link from "next/link";
import SipCalculator from "@/components/SipCalculator";
import StackedBars from "@/components/charts/StackedBars";
import { compute, fmt } from "@/lib/sip";

export const metadata: Metadata = {
  alternates: { canonical: "/lumpsum-calculator" },
  title: "Lumpsum Calculator",
  description:
    "Estimate what a one-time mutual fund investment could grow to. Includes the lumpsum formula, a ₹1 lakh growth table and a comparison with SIP.",
};

const AMOUNT = 100000;
const RATES = [8, 10, 12, 15];

const lump = (amount: number, rate: number, years: number) =>
  compute({ mode: "lumpsum", amount, rate, years, stepUp: 0 }).at(-1)!;

const example = lump(AMOUNT, 12, 10).value;
const GROWTH = [5, 10, 15, 20, 25].map((years) => ({ years, values: RATES.map((r) => lump(AMOUNT, r, years).value) }));
const CHART = [5, 10, 15, 20, 25, 30].map((years) => {
  const r = lump(AMOUNT, 12, years);
  return { label: `${years} yrs`, title: `After ${years} years`, invested: r.invested, value: r.value };
});
const DOUBLING = [6, 8, 10, 12, 15].map((rate) => ({ rate, rule: 72 / rate, exact: Math.log(2) / Math.log(1 + rate / 100) }));

const sip = compute({ mode: "sip", amount: 10000, rate: 12, years: 10, stepUp: 0 }).at(-1)!;
const sameTotal = lump(sip.invested, 12, 10);

const FAQS = [
  {
    q: "What is a lumpsum investment?",
    a: "It means putting one large amount into a mutual fund at once, instead of spreading it over monthly instalments. People often do this with a bonus, a maturity payout, an inheritance or money from selling an asset.",
  },
  {
    q: "Is lumpsum better than SIP?",
    a: "Neither is always better. If markets rise steadily, a lumpsum usually earns more because all the money is invested from day one. If markets fall soon after you invest, a SIP usually does better because later instalments buy at lower prices.",
  },
  {
    q: "What return should I enter?",
    a: "Try more than one. A cautious figure and an optimistic one give you a range, which is more useful than a single number. Past returns do not guarantee future returns.",
  },
  {
    q: "Does the result include tax and charges?",
    a: "No. It does not deduct capital gains tax or exit load. A fund's published returns are already after its expense ratio, so enter a return after that cost if you are using a fund's past figures.",
  },
  {
    q: "Can I withdraw a lumpsum investment early?",
    a: "Usually yes for open-ended funds, though some charge an exit load if you redeem within a set period. ELSS tax-saving funds have a 3-year lock-in.",
  },
];

export default function LumpsumPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Lumpsum</span>
          <h1>Lumpsum calculator</h1>
          <p className="lead">
            Estimate how much a one-time investment could be worth in the future, and what that amount would
            buy in today&apos;s money after inflation.
          </p>
        </div>
      </section>

      <section id="calculator" className="section calc-section">
        <div className="container">
          <SipCalculator mode="lumpsum" />
        </div>
      </section>

      <section className="section alt">
        <div className="container prose">
          <h2>The lumpsum formula</h2>
          <div className="definition">
            <span className="def-label">Formula</span>
            <p><strong>Future value = P × (1 + r)<sup>n</sup></strong></p>
            <p>P is the amount you invest, r is the yearly return as a decimal, and n is the number of years.</p>
          </div>
          <p>
            For example, {fmt(AMOUNT)} at 12% a year for 10 years is {fmt(AMOUNT)} × (1.12)<sup>10</sup>, which
            comes to <strong>{fmt(example)}</strong>. Of that, {fmt(example - AMOUNT)} is growth.
          </p>

          <h2>What ₹1 lakh could grow to</h2>
          <p>Each column assumes a different constant yearly return.</p>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Years</th>{RATES.map((r) => <th key={r}>{r}%</th>)}</tr></thead>
              <tbody>
                {GROWTH.map((g) => (
                  <tr key={g.years}><td>{g.years}</td>{g.values.map((v, i) => <td key={RATES[i]}>{fmt(v)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>The chart shows the 12% column, extended to 30 years. Your {fmt(AMOUNT)} stays the same; only the growth gets bigger.</p>
          <div className="card chart-card">
            <StackedBars items={CHART} height={280} maxBar={48} />
          </div>

          <h2>How long until your money doubles?</h2>
          <p>
            A quick way to estimate this is the <strong>Rule of 72</strong>: divide 72 by the yearly return. It is
            close to the exact answer at the returns most people use.
          </p>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Yearly return</th><th>Rule of 72</th><th>Exact</th></tr></thead>
              <tbody>
                {DOUBLING.map((d) => (
                  <tr key={d.rate}><td>{d.rate}%</td><td>{d.rule.toFixed(1)} years</td><td>{d.exact.toFixed(1)} years</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Lumpsum vs SIP with the same money</h2>
          <p>
            Suppose you invest {fmt(sip.invested)} in total and earn 12% a year for 10 years. Invested all at once, it
            grows to about <strong>{fmt(sameTotal.value)}</strong>. Spread over 120 monthly instalments of ₹10,000, it
            grows to about <strong>{fmt(sip.value)}</strong>.
          </p>
          <p>
            The lumpsum is ahead because every rupee is invested for the full 10 years, while the last SIP
            instalment is invested for only a month. This assumes you have the whole amount on day one and that
            returns never vary, which is not how real markets behave.
          </p>
          <p className="callout">
            This site compounds a lumpsum once a year and a SIP every month, as many calculators do. That slightly
            favours the SIP figure when you compare the two at the same percentage.
          </p>

          <h2>If you are worried about timing</h2>
          <p>
            Investing everything just before a fall is the main risk of a lumpsum. A common middle path is a
            <strong> Systematic Transfer Plan (STP)</strong>: you place the money in a lower-risk fund, then move a
            fixed amount into an equity fund every month. It spreads out your entry price, but if markets rise during
            that time you may earn less than by investing at once.
          </p>

          <h2>Lumpsum questions</h2>
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><div className="faq-a">{f.a}</div></details>
            ))}
          </div>
          <p>
            Investing monthly instead? Use the <Link href="/">SIP calculator</Link>, or see the effect of yearly
            increases with the <Link href="/step-up-sip-calculator">step-up SIP calculator</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
