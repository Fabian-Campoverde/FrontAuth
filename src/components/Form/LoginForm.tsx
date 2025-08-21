import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import InputForm from './components/CustomInput';
import { LoginFormValues, loginSchema } from './models/login.model';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {  RootState, useAppDispatch } from '../../store/index';
import { loginUserThunk } from '../../store/authSlice';
import { useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import { useEffect } from 'react';

const LoginForm = () =>{
    const {control, handleSubmit, formState:{errors}} =useForm<LoginFormValues>({
        resolver : zodResolver(loginSchema),
        mode: 'onSubmit',
        defaultValues:{ 
            email:'',
            password:'',    
        }
    });

    const {isAuthenticated, isLoading}= useSelector((state: RootState) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard'); 
          }   
    }, [isAuthenticated])
    

    const dispatch = useAppDispatch();
  
    const onSubmit: SubmitHandler<LoginFormValues> = (data) =>{
        // console.log(data);
        // fetch(data);
        dispatch(loginUserThunk(data)).then((response) => {
            console.log(response);
            if (response.meta.requestStatus === 'fulfilled') {
                return <Navigate to="/dashboard" replace/>
            } 
            else{
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Correo o contraseña incorrectos",
                    confirmButtonText: "Aceptar",
                    
                  });
            }
        });
    }
    

      

    return(
        <>
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md space-y-5 mt-10">
            
            <InputForm<LoginFormValues> name='email' label='Email' control={control} type='email' error={errors.email} /> 
            <InputForm<LoginFormValues> name='password' label='Password' control={control} type='password' error={errors.password} /> 
            
            <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
        disabled={isLoading}
      >
        {isLoading ? 'Iniciando Sesión...' : 'Iniciar Sesión'}
      </button>
      {/* {error && <p className="text-red-500 text-sm mt-2">{error.message}</p>} */}
        </form> 
        <Link to="/register" className="text-blue-500 hover:underline mt-4 block text-center">
            ¿No tienes una cuenta? Regístrate aquí  </Link>
        </>
    )
}

export default LoginForm;