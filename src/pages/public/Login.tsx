import LoginForm from "../../components/Form/LoginForm"


export const Login = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-6">Iniciar Sesión</h1>
            <LoginForm />
        </div>
    )
}

