import { Link } from "react-router-dom"


export const Welcome = () => {
  return (
    <div className="min-h-screen bg-indigo-600 text-white">
      <nav className="flex justify-between items-center p-4 bg-indigo-700">
        <h1 className="text-lg font-bold">TechStore</h1>
        <div className="flex gap-4 text-sm">
          <Link to="/">Inicio</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Registro</Link>
        </div>
      </nav>

      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Bienvenido</h2>
          <p className="text-sm text-gray-200">Tu tienda de tecnología online</p>
        </div>
      </div>
    </div>
  )
}

