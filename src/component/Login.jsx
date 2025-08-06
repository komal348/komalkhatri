export default function Login() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Login Page</h2>
      <form>
        <input type="email" placeholder="Email" className="block border mb-2 p-2" />
        <input type="password" placeholder="Password" className="block border mb-2 p-2" />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  );
}
