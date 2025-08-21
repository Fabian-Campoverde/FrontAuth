
import { z } from "zod";

export const schema= z.object({
    name: z.string().min(1,'El nombre es obligatorio'),
    email: z.string().email('Correo invalido').min(1,'El correo es obligatorio'),
    password: z.string().min(6,'La contraseña debe tener al menos 6 caracteres'),
    password_confirmation: z.string().min(6,'La confirmación debe tener al menos 6 caracteres'),
}).refine(data => data.password=== data.password_confirmation,{
    message: 'Las contraseñas son distintas',
    path: ['password_confirmation']
})

export type FormValues = z.infer<typeof schema>;