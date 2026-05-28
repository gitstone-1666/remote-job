import Link from "next/link";

const jobs = [
  {
    id: 1,
    title: "Reactエンジニア",
    company: "Tech Remote Inc",
    salary: "月80万円",
    location: "フルリモート",
  },
  {
    id: 2,
    title: "Next.jsフロントエンド",
    company: "Cloud Systems",
    salary: "月65万円",
    location: "全国OK",
  },
];

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl p-8">
      <h1 className="mb-6 text-4xl font-bold">
        Remote Job Finder
      </h1>

      <div className="space-y-4">
        {jobs.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
          >
            <div className="rounded-xl bg-white p-6 shadow transition hover:scale-[1.02] hover:shadow-lg">
              <h2 className="text-2xl font-bold">
                {job.title}
              </h2>

              <p className="mt-2 text-gray-600">
                {job.company}
              </p>

              <div className="mt-4 flex gap-4 text-sm">
                <span className="rounded bg-blue-100 px-3 py-1">
                  {job.salary}
                </span>

                <span className="rounded bg-green-100 px-3 py-1">
                  {job.location}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}