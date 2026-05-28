import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-gray-100">
        <header className="bg-black text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
            <h1 className="text-2xl font-bold">
              Remote Job
            </h1>

            <nav className="flex gap-4">
              <a href="/">Home</a>
              <a href="/jobs">Jobs</a>
              <a href="/login">Login</a>
            </nav>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}