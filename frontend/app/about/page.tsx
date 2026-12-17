import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white text-gray-800">
      <section className="bg-slate-50 px-6 py-20 text-center">
        <p className="mb-4 font-semibold text-blue-600">
          ABOUT NOTETAKINGAPP
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          A simple space for your ideas to grow.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
          NoteTakingApp helps you capture your thoughts, organize important
          information, and keep everything you need in one convenient place.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 font-semibold text-blue-600">OUR STORY</p>
          <h2 className="mb-5 text-3xl font-bold text-slate-900">
            Why NoteTakingApp?
          </h2>
          <p className="mb-4 leading-8 text-gray-600">
            Ideas, plans, and useful information can easily become scattered
            across different places. NoteTakingApp was created to provide a
            simple digital workspace where users can create, edit, organize,
            and access their notes.
          </p>
          <p className="leading-8 text-gray-600">
            The application is designed for students and anyone who wants to
            manage personal information, save learning materials, record daily
            thoughts, or organize project information in one convenient place.
          </p>
        </div>

        <div className="rounded-2xl bg-blue-50 p-8">
          <div className="mb-5 text-5xl">📚</div>
          <h3 className="mb-3 text-2xl font-bold text-slate-900">
            Your ideas. Your notes. Your space.
          </h3>
          <p className="leading-7 text-gray-600">
            A personal workspace designed to make capturing, organizing,
            managing, and finding information simple.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="mb-3 font-semibold text-blue-600">OUR OBJECTIVES</p>
            <h2 className="text-3xl font-bold text-slate-900">
              What we aim to achieve
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white p-7 shadow-sm">
              <div className="mb-4 text-3xl">📝</div>
              <h3 className="mb-3 text-xl font-bold">Capture Ideas</h3>
              <p className="leading-7 text-gray-600">
                Help users record thoughts, important information, and
                everyday ideas whenever they need to.
              </p>
            </div>

            <div className="rounded-xl bg-white p-7 shadow-sm">
              <div className="mb-4 text-3xl">📁</div>
              <h3 className="mb-3 text-xl font-bold">Stay Organized</h3>
              <p className="leading-7 text-gray-600">
                Allow users to arrange notes into categories and manage
                information more easily.
              </p>
            </div>

            <div className="rounded-xl bg-white p-7 shadow-sm">
              <div className="mb-4 text-3xl">🔍</div>
              <h3 className="mb-3 text-xl font-bold">Find Information</h3>
              <p className="leading-7 text-gray-600">
                Make it easier for users to search their notes and access
                useful information when needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-slate-900">
          Start organizing what matters.
        </h2>
        <p className="mx-auto mb-7 max-w-xl leading-7 text-gray-600">
          Make NoteTakingApp your place for capturing ideas and keeping your
          information together.
        </p>
        <Link
          href="/login"
          className="inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Get Started
        </Link>
      </section>

      <section className="border-t border-gray-100 px-6 py-8 text-center">
        <p className="mb-3 font-semibold text-blue-600">PROJECT DEVELOPER</p>
        <p className="font-semibold text-slate-900">
          NYIRAMBARUSHIMANA Assumpta
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Registration Number: 223016189
        </p>
        <p className="mt-1 text-sm text-gray-600">
          University of Rwanda · College of Business and Economics (CBE)
        </p>
        <p className="mt-1 text-sm text-gray-600">
          Business Information Technology (BIT)
        </p>
      </section>
    </main>
  );
}
