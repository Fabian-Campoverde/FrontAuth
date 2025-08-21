import RegisterForm from "../../components/Form/RegisterForm"



export const Register = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">Crear cuenta</h2>
        <RegisterForm />
      </div>
    </div>

  )
}

