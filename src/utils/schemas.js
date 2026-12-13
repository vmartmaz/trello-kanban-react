import { z } from 'zod';

export const boardSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'El nombre debe tener al menos 2 caracteres')
        .max(80, 'El nombre no puede superar los 80 caracteres'),
    desc: z
        .string()
        .trim()
        .max(300, 'La descripción no puede superar los 300 caracteres')
        .optional()
        .default(''),
});

export const listSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, 'El nombre de la columna es obligatorio')
        .max(60, 'Máximo 60 caracteres'),
    });

    export const cardSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'El título de la tarjeta debe tener al menos 2 caracteres')
        .max(120, 'Máximo 120 caracteres'),
    desc: z
        .string()
        .trim()
        .max(500, 'La descripción es demasiado larga')
        .optional()
        .default(''),
});

export const checklistSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'El nombre del checklist debe tener al menos 2 caracteres')
        .max(80, 'Máximo 80 caracteres'),
});

export const labelSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, 'El nombre de la etiqueta es obligatorio')
        .max(40, 'Máximo 40 caracteres'),
    color: z.enum(['green', 'yellow', 'orange', 'red', 'purple', 'blue', 'sky', 'lime', 'pink', 'black']),
});