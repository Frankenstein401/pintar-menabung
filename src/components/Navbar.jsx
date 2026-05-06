import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white border-b border-gray-100 px-6 py-0 flex items-stretch">
      <div className="flex items-center pr-8 border-r border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">P</span>
          </div>
          <span className="font-bold text-gray-800 text-sm">PintarMenabung</span>
        </div>
      </div>

      <div className="flex items-stretch gap-1 px-4 flex-1">
        <Link
          to="/categories"
          className={`flex items-center px-4 text-sm font-medium border-b-2 transition-colors ${
            isActive('/categories')
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Kategori
        </Link>
        <Link
          to="/currencies"
          className={`flex items-center px-4 text-sm font-medium border-b-2 transition-colors ${
            isActive('/currencies')
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Mata Uang
        </Link>
      </div>

      <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center">
            <span className="text-emerald-700 text-xs font-semibold">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="text-sm text-gray-600 font-medium">{user?.name}</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs px-3 py-1.5 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          Keluar
        </button>
      </div>
    </nav>
  )
}

export default Navbar
