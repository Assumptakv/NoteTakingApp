import Link from "next/link";

const features = [
  {
    icon: "📝",
    title: "Create Notes",
    description: "Capture your thoughts, important information, and everyday ideas in one place.",
  },
  {
    icon: "📁",
    title: "Organize Your Ideas",
    description: "Keep your notes organized with categories and make information easier to find.",
  },
  {
    icon: "🔍",
    title: "Find Notes Easily",
    description: "Search through your notes and quickly access the information you need.",
  },
  {
    icon: "🔐",
    title: "Your Personal Space",
    description: "Sign in to access and manage your own personal collection of notes.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-indigo-700">
            NoteTakingApp
          </Link>

          <div className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <Link href="/" className="text-indigo-700">Home</Link>
            <Link href="/about" className="hover:text-indigo-700">About Us</Link>
            <Link href="/contact" className="hover:text-indigo-700">Contact Us</Link>
            <Link href="/feedback" className="hover:text-indigo-700">Feedback</Link>
          </div>

          <Link
            href="/login"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </nav>
      </header>

      <section className="overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-purple-800 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
              Your ideas deserve a space
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Organize your thoughts.
              <span className="block text-indigo-200">Simplify your life.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-indigo-100">
              NoteTakingApp helps you capture ideas, organize your notes, and keep
              important information together in one simple workspace.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/login"
                className="rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-800 shadow-lg transition hover:bg-indigo-50"
              >
                Start Taking Notes
              </Link>
              <Link
                href="/about"
                className="rounded-xl border border-white/40 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-white p-6 text-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-indigo-600">MY WORKSPACE</p>
                    <h2 className="mt-1 text-2xl font-extrabold">My Notes</h2>
                  </div>
                  <div className="rounded-xl bg-indigo-100 p-3 text-2xl">📒</div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="font-bold">My Daily Ideas</p>
                    <p className="mt-1 text-sm text-slate-500">Keep track of your thoughts and plans.</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="font-bold">Learning Notes</p>
                    <p className="mt-1 text-sm text-slate-500">Save useful information for later.</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <p className="font-bold">My Projects</p>
                    <p className="mt-1 text-sm text-slate-500">Organize ideas and project details.</p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-indigo-50 p-4 text-center text-sm font-semibold text-indigo-700">
                  Your ideas. Your notes. Your space.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-indigo-600">What NoteTakingApp offers</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Everything you need to stay organized</h2>
          <p className="mt-4 leading-7 text-slate-600">
            A simple space designed to help you manage information and make your ideas easier to organize.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-3xl">{feature.icon}</div>
              <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-indigo-50 px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold">Ready to organize your ideas?</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Create an account or sign in to start managing your notes with NoteTakingApp.
          </p>
          <Link
            href="/login"
            className="mt-7 inline-block rounded-xl bg-indigo-600 px-8 py-3.5 font-bold text-white shadow-md transition hover:bg-indigo-700"
          >
            Get Started Today
          </Link>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-12 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-white">NoteTakingApp</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              Your ideas. Your notes. Your space. A simple place to capture and organize what matters.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white">Explore</h3>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href="/about" className="hover:text-white">About Us</Link>
              <Link href="/login" className="hover:text-white">Login</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 pt-7 text-center">
          <p className="font-semibold text-white">Developed by NYIRAMBARUSHIMANA Assumpta</p>
          <p className="mt-2 text-sm text-slate-400">Registration Number: 223016189</p>
          <p className="mt-1 text-sm text-slate-400">University of Rwanda · College of Business and Economics (CBE)</p>
          <p className="mt-1 text-sm text-slate-400">Business Information Technology (BIT)</p>
          <p className="mt-5 text-xs text-slate-500">© 2026 NoteTakingApp. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}


