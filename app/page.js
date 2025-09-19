export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        🎓 Coaching Management System
      </h1>
      <div className="flex gap-4">
        <a
          href="/auth/login"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Login
        </a>
        <a
          href="/auth/register"
          className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          Register
        </a>
      </div>
    </main>
  );
}
