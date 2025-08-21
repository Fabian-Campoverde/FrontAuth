import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { FormValues, schema } from './models/register.model';
import InputForm from './components/CustomInput';
import { Link, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '../../store';
import { registerUserThunk } from '../../store/authSlice';






const RegisterForm = () =>{
    const {control, handleSubmit,setError, formState:{errors}} =useForm<FormValues>({
        resolver : zodResolver(schema),
        mode: 'onSubmit',
        defaultValues:{
            name:'',
            email:'',
            password:'',
            password_confirmation:''
        }
    });

    // const { loading, data, error,  fetch } = useApi<null, FormValues>(createUser);
    
    const { isLoading}= useSelector((state: RootState) => state.auth);
    

    const dispatch = useAppDispatch();
    
    const onSubmit: SubmitHandler<FormValues> = (data) =>{
        dispatch(registerUserThunk(data)).then((response) => {
                    console.log(response);
                    if (response.meta.requestStatus === 'fulfilled') {
                        return <Navigate to="/dashboard" replace/>
                    } 
                    else{
                      console.log(response.payload.errors);
                      const fieldErrors = response.payload.errors;

      if (fieldErrors) {
        Object.entries(fieldErrors).forEach(([field, messages]) => {
          setError(field as keyof FormValues, {
            type: 'server',
            message: Array.isArray(messages) ? messages[0] : messages,
          });
        });
      } else {
        alert('Ocurrió un error desconocido.');
      }
                    }
                      });
                    }
                
                    
    // useEffect(() => {
    //     if (error && axios.isAxiosError(error)) {
    //       const response = error.response;
      
    //       if (response?.data) {
    //         const { message, errors } = response.data;
      
    //         // Mostrar mensaje general
    //         if (message) {
    //           alert(`Error: ${message}`);
    //         }
      
    //         // Mostrar errores por campo
    //         if (errors) {
    //           Object.entries(errors).forEach(([field, msgs]) => {
    //             setError(field as keyof FormValues, {
    //               type: "server",
    //               message: Array.isArray(msgs) ? msgs[0] : msgs,
    //             });
    //           });
    //         }
    //       } else {
    //         alert("Ocurrió un error en el servidor.");
    //       }
    //     }
    //   }, [error]);
    // useEffect(() => {
    //     if (data) {
    //       console.log("Respuesta de la API:", data);
    //     }
    //   }, [data]);

      

    return(
        <>
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md space-y-5 mt-10">
            <InputForm<FormValues> name='name' label='Name' control={control} type='text' error={errors.name} /> 
            <InputForm<FormValues> name='email' label='Email' control={control} type='email' error={errors.email} /> 
            <InputForm<FormValues> name='password' label='Password' control={control} type='password' error={errors.password} /> 
            <InputForm<FormValues> name='password_confirmation' label='Confirm Password' control={control} type='password' error={errors.password_confirmation} />
            <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
        disabled={isLoading}
      >
        {isLoading ? 'Registering...' : 'Register'}
      </button>
      {/* {error && <p className="text-red-500 text-sm mt-2">{error.message}</p>} */}
        </form> 
        <Link to='/login' className='text-blue-500 text-center block mt-5'>Ya tienes cuenta? Inicia sesión</Link>
        <Link to='/' className='text-blue-500 text-center block mt-5'>Volver al inicio</Link>
        </>
    )
}

export default RegisterForm;