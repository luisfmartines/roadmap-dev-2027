import { z } from 'zod';

export const siteSchema = z.object({
  titulo: z.string().min(1),
  subtitulo: z.string().min(1),
});

export type Site = z.infer<typeof siteSchema>;
