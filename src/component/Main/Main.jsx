import { Link } from 'react-router-dom';

export default function Main() {
  return (
    <div className="flex justify-center space-x-4 mt-10">
      <Link to="/login">
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Login</button>
      </Link>
      <Link to="/register">
        <button className="bg-green-500 text-white px-4 py-2 rounded">Register</button>
      </Link>
    </div>
  );
}
