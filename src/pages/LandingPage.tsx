import { Link } from 'react-router-dom';
import { MarketingSiteHeader } from '../components/SiteHeader';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300">
      <MarketingSiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(52,211,153,0.22),transparent)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
            aria-hidden
          />

          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Built for shops & distributors
            </p>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Track every brand, product, and{' '}
              <span className="bg-gradient-to-r from-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                margin
              </span>{' '}
              in one place
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-400 sm:text-xl">
              Apna Traker helps you organise inventory by brand, edit MRP and
              rates inline, and see margin at a glance—so you spend less time in
              spreadsheets and more time running your business.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/login?mode=register"
                className="inline-flex w-full min-w-[200px] items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 px-8 py-3.5 text-base font-semibold text-slate-900 shadow-lg shadow-emerald-500/25 transition hover:brightness-105 sm:w-auto"
              >
                Create free account
              </Link>
              <Link
                to="/login"
                className="inline-flex w-full min-w-[200px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 sm:w-auto"
              >
                I already have an account
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="scroll-mt-20 border-t border-white/[0.06] bg-slate-900/40 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Everything you need to stay on top of stock
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
              Simple screens, fast edits, and a layout that works on your phone
              or desktop.
            </p>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: '🏷️',
                  title: 'Brands at a glance',
                  body: 'Open any brand to see all its products in one clean list—no more hunting through files.',
                },
                {
                  icon: '📊',
                  title: 'Margins that make sense',
                  body: 'Per-piece rates and margin hints help you price counter, wholesale, and buy correctly.',
                },
                {
                  icon: '⚡',
                  title: 'Edit in the flow',
                  body: 'Update names, MRP, quantities, and rates inline. Press Enter to save and move on.',
                },
                {
                  icon: '🔒',
                  title: 'Your data, your account',
                  body: 'Sign in with a secure token. Your brands and products stay tied to your workspace.',
                },
                {
                  icon: '📱',
                  title: 'Works where you are',
                  body: 'Responsive design so you can check stock from the shop floor or the warehouse.',
                },
                {
                  icon: '🌿',
                  title: 'Lightweight & focused',
                  body: 'No clutter—just brands, items, and the numbers that matter for daily trading.',
                },
              ].map((card) => (
                <article
                  key={card.title}
                  className="group rounded-2xl border border-white/[0.08] bg-slate-950/60 p-6 shadow-xl shadow-black/20 transition hover:border-emerald-500/30 hover:bg-slate-950/80"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-white/10 to-white/5 text-2xl ring-1 ring-white/10 transition group-hover:ring-emerald-500/30">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing & access — not “invest whatever you want”; software use vs investment */}
        <section
          id="pricing"
          className="scroll-mt-20 border-t border-white/[0.06] px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Pricing & who can use Apna Traker
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-slate-400">
              Signing up here is{' '}
              <strong className="font-medium text-slate-300">not like putting money into a scheme</strong>
              —you&apos;re requesting access to a tool that helps you track brands,
              stock, and margins. Any future payment would be{' '}
              <strong className="font-medium text-slate-300">
                a fixed software fee or subscription
              </strong>{' '}
              (similar to Excel online, WhatsApp Business tools, or other apps),
              not an open-ended &quot;invest any amount&quot; deposit.
            </p>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              <article className="rounded-2xl border border-white/[0.08] bg-slate-950/60 p-6 ring-1 ring-white/[0.04] lg:col-span-2">
                <h3 className="text-lg font-semibold text-white">
                  Why would someone pay (when we introduce plans)?
                </h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-400">
                  <li>
                    <span className="text-slate-300">Save time:</span> less
                    jumping between spreadsheets, notebooks, and chats.
                  </li>
                  <li>
                    <span className="text-slate-300">Fewer costly mistakes:</span>{' '}
                    clearer margins and rates when you buy or quote.
                  </li>
                  <li>
                    <span className="text-slate-300">Hosting & upkeep:</span> your
                    data lives on servers that need maintenance and security—we
                    pass a fair portion of that as a predictable monthly fee, not a
                    random &quot;top-up.&quot;
                  </li>
                </ul>
              </article>
              <article className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.08] p-6">
                <h3 className="text-lg font-semibold text-white">
                  How much—and what now?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100/90">
                  We have{' '}
                  <strong className="text-white">not set public prices</strong> on
                  this page yet. When paid tiers go live, you&apos;ll see a clear
                  list (for example FREE / ₹X per shop / ₹Y for teams)—not “pay
                  whatever you feel like.” Until then: focus on registering and
                  getting <strong className="text-white">owner approval</strong> on
                  your email if the workspace is invitation-only.
                </p>
              </article>
            </div>

            <p className="mx-auto mt-10 max-w-2xl rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-100/90">
              <strong className="text-amber-200">Investment vs software:</strong>{' '}
              If you&apos;re comparing this to equities, SIPs, or “give money and earn
              returns,” that&apos;s different. Here you&apos;d only pay for{' '}
              <em>using</em> the tracker—same idea as paying for SaaS billing or CRM
              software for your shop.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How it works
            </h2>
            <ol className="mx-auto mt-14 grid max-w-3xl gap-8 sm:grid-cols-3 sm:gap-6">
              {[
                {
                  step: '1',
                  title: 'Sign up',
                  body: 'Create an account in seconds with email and password.',
                },
                {
                  step: '2',
                  title: 'Add brands',
                  body: 'Create brands you stock—each gets its own product list.',
                },
                {
                  step: '3',
                  title: 'Track & edit',
                  body: 'Add products, tune rates, and watch margins as you trade.',
                },
              ].map((item) => (
                <li
                  key={item.step}
                  className="relative rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-transparent p-6 text-center"
                >
                  <span className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-bold text-emerald-300 ring-1 ring-emerald-500/40">
                    {item.step}
                  </span>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why us / CTA */}
        <section
          id="why-us"
          className="scroll-mt-20 border-t border-white/[0.06] px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-4xl rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-slate-900/80 to-cyan-500/10 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to organise your inventory?
            </h2>
            <p className="mt-4 text-slate-400">
              Join Apna Traker and keep brands, SKUs, and pricing under control
              from one dashboard.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/login?mode=register"
                className="inline-flex rounded-full bg-white px-8 py-3.5 text-base font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100"
              >
                Get started free
              </Link>
              <Link
                to="/login"
                className="text-sm font-medium text-emerald-300 underline-offset-4 hover:text-emerald-200 hover:underline"
              >
                Log in instead →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] px-4 py-8 text-center text-sm text-slate-500 sm:px-6">
        <p>© {new Date().getFullYear()} Apna Traker. Trade smarter.</p>
      </footer>
    </div>
  );
}
