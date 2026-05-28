type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function JobDetail({
  params,
}: Props) {
  const { id } = await params;

  return (
    <main className="mx-auto max-w-4xl p-8">
      <div className="rounded-xl bg-white p-8 shadow">
        <h1 className="text-4xl font-bold">
          求人詳細 #{id}
        </h1>

        <p className="mt-4 text-gray-600">
          ここに求人詳細を書く
        </p>
      </div>
    </main>
  );
}