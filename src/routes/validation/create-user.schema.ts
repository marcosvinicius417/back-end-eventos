import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  email: z.email({ message: 'Email inválido' }),
  token: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  birthDate: z.string().refine((date) => {
    const birthDate = new Date(date);
    if (isNaN(birthDate.getTime())) return false;

    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    return age >= 18;
  }, 'Usuário deve ser maior de idade'),
  phone: z.string().regex(/^\d{10,11}$/, 'Telefone inválido')
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;