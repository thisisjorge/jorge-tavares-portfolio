import { z } from 'zod'

export const messageSchema = z.string().trim().min(15, 'Escreva pelo menos 15 caracteres para fornecer contexto.').max(2000, 'O limite é de 2.000 caracteres.')
const optionalText = z.string().trim().max(120, 'O limite é de 120 caracteres.').optional()
export const leadRequestSchema = z.object({ name: optionalText, company: optionalText, businessType: optionalText, message: messageSchema, budget: z.enum(['', 'under-2k', '2k-5k', '5k-15k', 'over-15k', 'undefined']).optional(), urgency: z.enum(['', 'low', 'medium', 'high']).optional() }).strict()
export const supportRequestSchema = z.object({ message: messageSchema }).strict()
export const workflowRequestSchema = z.object({ simulateError: z.boolean().default(false), description: z.string().optional() }).strict()

export const leadResponseSchema = z.object({ score: z.number().min(0).max(100), intent: z.string(), urgency: z.string(), fit: z.string(), summary: z.string(), recommendedAction: z.string() })
export const supportResponseSchema = z.object({ category: z.string(), priority: z.string(), sentiment: z.string(), summary: z.string(), department: z.string(), recommendedAction: z.string() })
export const workflowResponseSchema = z.object({ executionId: z.string(), mode: z.enum(['mock', 'live', 'fallback-deterministic']), status: z.enum(['success', 'error']), completedSteps: z.array(z.string()), failedStep: z.string().nullable(), output: z.object({ received: z.boolean(), validated: z.boolean(), transformed: z.boolean(), classification: z.string().nullable(), persisted: z.boolean(), message: z.string() }).optional(), steps: z.array(z.object({ id: z.string(), type: z.string(), title: z.string(), description: z.string() })).optional() })
export type LeadRequest = z.infer<typeof leadRequestSchema>
export type LeadResponse = z.infer<typeof leadResponseSchema>
export type SupportRequest = z.infer<typeof supportRequestSchema>
export type SupportResponse = z.infer<typeof supportResponseSchema>
export type WorkflowRequest = z.infer<typeof workflowRequestSchema>
export type WorkflowResponse = z.infer<typeof workflowResponseSchema>
export type LabResult = LeadResponse | SupportResponse | WorkflowResponse
