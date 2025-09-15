import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .email({ error: 'Formato de email inválido' }),
  password: z.string({
    error: 'Senha é obrigatória',
  })
});
export type LoginDTO = z.infer<typeof loginSchema>;
