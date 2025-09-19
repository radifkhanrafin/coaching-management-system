export default function LoginPage() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login</h2>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Student ID / Email"
            className="border p-3 rounded"
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded"
          />
          <button className="bg-blue-500 text-white py-3 rounded hover:bg-blue-600">
            Login
          </button>
        </form>
        <p className="text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <a href="/auth/register" className="text-blue-500">Register</a>
        </p>
      </div>
    </div>
  );
}
