import { z } from 'zod';

// Esquema para validação de criação de eventos
export const createEventSchema = z.object({
  title: z.string()
    .min(3, 'O título deve ter pelo menos 3 caracteres')
    .max(100, 'O título não pode exceder 100 caracteres'),

  description: z.string()
    .min(10, 'A descrição deve ter pelo menos 10 caracteres')
    .max(1000, 'A descrição não pode exceder 1000 caracteres'),

  date: z.string({ error: 'A data é obrigatória' }),

  location: z.string().min(1, 'Location é obrigatório'),


  category: z.string().min(1, 'Categoria é obrigatória'),

  status: z.enum(['Ativo', 'Cancelado', 'Esgotado', 'Encerrado'],),

  price: z.string({ error: 'O preço é obrigatório' })

});

export type CreateEventDTO = z.infer<typeof createEventSchema>;