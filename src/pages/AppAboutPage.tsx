import { Link } from 'react-router-dom';

/**
 * In-app “home” info for signed-in users — how Apna Traker helps day to day.
 */
export default function AppAboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-medium uppercase tracking-wide text-emerald-600">
          Welcome back
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          How Apna Traker works for you
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-600">
          You’re signed in. Use this page as a quick refresher on what the app
          does and where to go next.
        </p>

        <section className="mt-10 space-y-6 text-gray-700">
          <article>
            <h2 className="text-lg font-semibold text-gray-900">Brands</h2>
            <p className="mt-2 leading-relaxed">
              Each brand gets its own shelf in the app. Open{' '}
              <Link
                to="/brands"
                className="font-medium text-emerald-600 hover:text-emerald-700"
              >
                Brands
              </Link>{' '}
              to see all names, add new ones, rename typos, or remove a brand you
              no longer stock.
            </p>
          </article>
          <article>
            <h2 className="text-lg font-semibold text-gray-900">Products</h2>
            <p className="mt-2 leading-relaxed">
              Pick a brand card to open its product list. Edit MRP, pack size,
              buy / wholesale / counter rates inline, search items, and add new
              SKUs. Margin hints help you stay profitable.
            </p>
          </article>
          <article>
            <h2 className="text-lg font-semibold text-gray-900">Security</h2>
            <p className="mt-2 leading-relaxed">
              Your session uses a secure token stored in this browser. Use{' '}
              <strong>Log out</strong> in the top bar anytime—on any page—when
              you finish, especially on a shared device.
            </p>
          </article>
          <article>
            <h2 className="text-lg font-semibold text-gray-900">Billing & access</h2>
            <p className="mt-2 leading-relaxed">
              Your account works after the owner approves your email—that&apos;s access
              control, not a wallet or investment.{' '}
              <strong>Pricing is not billed in this app yet.</strong> When paid plans
              exist, they will be a predictable software fee or subscription—not
              customers choosing random &quot;investment&quot; amounts. See the{' '}
              <Link
                to={{ pathname: '/', hash: 'pricing' }}
                className="font-medium text-emerald-600 hover:text-emerald-700"
              >
                Pricing &amp; access section
              </Link>{' '}
              on the public home page for the full explanation.
            </p>
          </article>
          <article>
            <h2 className="text-lg font-semibold text-gray-900">Public site</h2>
            <p className="mt-2 leading-relaxed">
              The marketing website with full feature highlights lives at the{' '}
              <Link
                to="/"
                className="font-medium text-emerald-600 hover:text-emerald-700"
              >
                public home
              </Link>
              . You can visit it while staying logged in here.
            </p>
          </article>
        </section>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/brands"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Go to Brands
          </Link>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Visit marketing page
          </Link>
        </div>
      </div>
    </div>
  );
}
