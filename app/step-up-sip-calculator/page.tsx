import type { Metadata } from "next";
import Link from "next/link";
import SipCalculator from "@/components/SipCalculator";
import StackedBars from "@/components/charts/StackedBars";
import { compute, fmt } from "@/lib/sip";

export const metadata: Metadata = {
  alternates: { canonical: "/step-up-sip-calculator" },
  title: "Step-up SIP Calculator",
  description:
    "See how raising your SIP every year changes your final value. Compare a regular SIP with a 5%, 10% or 15% annual step-up, with worked examples.",
};

const MONTHLY = 10000;
const RATE = 12;
const STEP = 10;

const result = (years: number, stepUp: number) =>
  compute({ mode: "sip", amount: MONTHLY, rate: RATE, years, stepUp }).at(-1)!;

const BY_YEARS = [5, 10, 15, 20, 25].map((years) => ({ years, flat: result(years, 0), step: result(years, STEP) }));
const BY_STEP = [0, 5, 10, 15].map((s) => {
  const r = result(20, s);
  return { label: s ? `${s}%` : "None", title: s ? `${s}% step-up, 20 years` : "No step-up, 20 years", invested: r.invested, value: r.value };
});
const SCHEDULE = compute({ mode: "sip", amount: MONTHLY, rate: RATE, years: 5, stepUp: STEP });
const twenty = BY_YEARS.find((r) => r.years === 20)!;

const FAQS = [
  {
    q: "What is a good step-up percentage?",
    a: "One you can keep up. Many people choose a figure at or a little below their usual yearly pay rise. If your income is uneven, start with 5% and raise it later.",
  },
  {
    q: "When does the first increase happen?",
    a: "In this calculator the first increase applies from the start of year 2, then once every 12 months. Fund houses may let you pick the month, so your own schedule can differ slightly.",
  },
  {
    q: "Can I add a step-up to a SIP I already have?",
    a: "It depends on the fund house and platform. Some let you add a top-up to a running SIP. Others ask you to register a new SIP for the extra amount, which has the same effect.",
  },
  {
    q: "Is a step-up by percentage the same as a step-up by a fixed amount?",
    a: "No. A 10% step-up grows every year because it applies to the latest instalment. A fixed step-up, such as ₹1,000 a year, adds the same amount each time. This calculator uses a percentage.",
  },
  {
    q: "What if I cannot afford the increase one year?",
    a: "You can usually change or cancel the step-up, or the SIP itself. Check the rules of your fund house first. The units you already own stay invested.",
  },
];

export default function StepUpPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Step-up SIP</span>
          <h1>Step-up SIP calculator</h1>
          <p className="lead">
            Find out what happens when you raise your SIP a little every year. The calculator below starts
            with a {STEP}% annual step-up; change it to match your own plan.
          </p>
        </div>
      </section>

      <section id="calculator" className="section calc-section">
        <div className="container">
          <SipCalculator stepUp={STEP} />
        </div>
      </section>

      <section className="section alt">
        <div className="container prose">
          <h2>What is a step-up SIP?</h2>
          <p>
            A step-up SIP, also called a top-up SIP, is a monthly investment that increases automatically once
            a year. You start with an amount you can manage today, and it grows along with your income.
          </p>
          <p>
            For example, a {fmt(MONTHLY)} SIP with a {STEP}% step-up looks like this over the first five years:
          </p>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Year</th><th>Monthly SIP</th><th>Total invested so far</th></tr></thead>
              <tbody>
                {SCHEDULE.map((r) => (
                  <tr key={r.year}><td>{r.year}</td><td>{fmt(r.monthly!)}</td><td>{fmt(r.invested)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Regular SIP vs step-up SIP</h2>
          <p>
            Both plans below start at {fmt(MONTHLY)} a month and assume a {RATE}% yearly return. The only
            difference is the {STEP}% annual increase.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Years</th><th>Regular: invested</th><th>Regular: value</th><th>Step-up: invested</th><th>Step-up: value</th></tr>
              </thead>
              <tbody>
                {BY_YEARS.map((r) => (
                  <tr key={r.years}>
                    <td>{r.years}</td><td>{fmt(r.flat.invested)}</td><td>{fmt(r.flat.value)}</td>
                    <td>{fmt(r.step.invested)}</td><td>{fmt(r.step.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            After 20 years the step-up plan is worth <strong>{fmt(twenty.step.value - twenty.flat.value)} more</strong>.
            Part of that is simply because you put in {fmt(twenty.step.invested - twenty.flat.invested)} more of your
            own money. The rest is growth on those extra instalments.
          </p>

          <h2>How much difference does the percentage make?</h2>
          <p>The same {fmt(MONTHLY)} SIP over 20 years at {RATE}%, with four different step-ups:</p>
          <div className="card chart-card">
            <StackedBars items={BY_STEP} height={280} maxBar={64} />
          </div>

          <h2>How the calculation works</h2>
          <ol>
            <li>Each instalment is added at the start of the month and earns one-twelfth of the yearly return every month.</li>
            <li>After every 12 instalments, the monthly amount is multiplied by (1 + step-up ÷ 100).</li>
            <li>This repeats until the end of the period you choose.</li>
          </ol>

          <h2>Before you choose a step-up</h2>
          <ul>
            <li><b>Look at the last year, not just the first.</b> At {STEP}% a year, {fmt(MONTHLY)} becomes {fmt(MONTHLY * Math.pow(1 + STEP / 100, 19))} a month by year 20. Check the year-by-year table to see whether that is realistic for you.</li>
            <li><b>Keep an emergency fund first.</b> A smaller step-up you can maintain is better than a large one you have to cancel.</li>
            <li><b>Set a cap if your fund house offers one,</b> so the instalment stops rising at a level you are comfortable with.</li>
          </ul>
          <p className="callout">
            These figures assume the same return every year. Real mutual fund returns go up and down and are not
            guaranteed, so treat the results as estimates.
          </p>

          <h2>Step-up SIP questions</h2>
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><div className="faq-a">{f.a}</div></details>
            ))}
          </div>
          <p>
            Investing a single amount instead? Try the <Link href="/lumpsum-calculator">lumpsum calculator</Link>,
            or read the <Link href="/learn">full guide to SIPs</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
