import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav className="bg-blue-700 text-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
                <Link to="/" className="text-xl font-bold">ServeEase</Link>
                <Link
                    to="/login"
                    className="rounded bg-white px-3 py-1 text-blue-700 hover:bg-blue-50"
                >
                    Login
                </Link>
            </div>
        </nav>
    )
}