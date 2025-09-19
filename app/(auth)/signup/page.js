export default function signup() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-green-600">Register</h2>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Full Name" className="border p-3 rounded" />
          <input type="text" placeholder="Phone Number" className="border p-3 rounded" />
          <input type="text" placeholder="Address" className="border p-3 rounded" />
          <input type="text" placeholder="Class" className="border p-3 rounded" />
          <input type="text" placeholder="Subjects" className="border p-3 rounded" />
          <input type="password" placeholder="Password" className="border p-3 rounded" />
          <button className="bg-green-500 text-white py-3 rounded hover:bg-green-600">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
