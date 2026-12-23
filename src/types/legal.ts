export type UserRole = 'partner' | 'lawyer' | 'paralegal';
export interface Lawyer { id:string; name:string; oab:string; specialty:string; email:string; phone:string; hourlyRate:number; roleTitle:string; color:string; active:boolean; role:UserRole }
export type ClientType = 'PF'|'PJ';
export interface LegalClient { id:string; type:ClientType; name:string; document:string; email:string; phone:string; address:string; contactPerson?:string; responsibleLawyerId:string; status:'ativo'|'prospecto'|'inativo'; notes?:string; createdAt:string }
export type PracticeArea='Cível'|'Trabalhista'|'Tributário'|'Empresarial'|'Consumidor'|'Família'|'Previdenciário';
export type CasePhase='conhecimento'|'instrucao'|'recursal'|'execucao'|'arquivado';
export type CaseStatus='ativo'|'suspenso'|'acordo'|'encerrado_ganho'|'encerrado_perdido';
export type LossRisk='remoto'|'possivel'|'provavel';
export interface CaseMovement { id:string; dateISO:string; title:string; description:string; authorId:string; source:'manual'|'dje' }
export interface LegalCase { id:string; cnjNumber:string; internalCode:string; title:string; clientId:string; clientPole:'ativo'|'passivo'; opposingParty:string; area:PracticeArea; court:string; courtUnit:string; district:string; phase:CasePhase; status:CaseStatus; lossRisk:LossRisk; claimValue:number; provisionValue:number; responsibleLawyerId:string; distributedAt:string; summary:string; tags:string[]; movements:CaseMovement[] }
export type DeadlineCountMode='dias_uteis'|'dias_corridos'; export type DeadlineKind='prazo_fatal'|'audiencia'|'diligencia'|'reuniao'; export type DeadlineStatus='pendente'|'em_andamento'|'cumprido'|'cancelado';
export interface LegalDeadline { id:string; caseId?:string; clientId?:string; responsibleLawyerId:string; kind:DeadlineKind; title:string; publicationDate?:string; countMode?:DeadlineCountMode; daysCount?:number; suspendRecess?:boolean; dueDate:string; dueTime?:string; locationOrLink?:string; priority:'normal'|'alta'|'fatal'; status:DeadlineStatus; completedAt?:string; notes?:string }
export type DjePublicationStatus='pendente'|'tratada'|'descartada';
export interface DjePublication { id:string; caseId?:string; cnjNumber:string; journal:string; publishedAt:string; excerpt:string; suggestedDays:number; suggestedMode:DeadlineCountMode; status:DjePublicationStatus; convertedDeadlineId?:string }
export type FeeModel='fixo_mensal'|'por_hora'|'exito'|'hibrido';
export interface FeeAgreement { id:string; code:string; clientId:string; caseId?:string; model:FeeModel; monthlyOrFixedAmount:number; hourlyRate?:number; successPercent?:number; startDate:string; active:boolean; notes?:string }
export interface TimeEntry { id:string; lawyerId:string; clientId:string; caseId?:string; date:string; minutes:number; hourlyRate:number; billable:boolean; billed:boolean; invoiceId?:string; description:string }
export type FinancialCategory='Honorários Fixos'|'Honorários Timesheet'|'Honorários de Êxito'|'Reembolso de Custas'|'Custas Processuais'|'Diligência / Correspondente'|'Aluguel & Estrutura'|'Sistemas & Assinaturas';
export interface FinancialEntry { id:string; type:'receita'|'despesa'; category:FinancialCategory; description:string; clientId?:string; caseId?:string; amount:number; reimbursable?:boolean; dueDate:string; paidAt?:string; status:'pendente'|'pago'|'atrasado'; paymentMethod:'pix'|'boleto'|'transferencia'|'cartao' }
export type LegalDocumentType='procuracao'|'contrato_honorarios'|'substabelecimento'|'notificacao_extrajudicial';
export interface LegalDocument { id:string; type:LegalDocumentType; title:string; clientId:string; caseId?:string; lawyerId:string; content:string; createdAt:string; signedAt?:string; signatureDataUrl?:string|null; signedBy?:string }
export interface LegalState { firm:{name:string;oabSociety:string;cnpj:string;phone:string;email:string;address:string;defaultHourlyRate:number;monthlyBillingGoal:number}; activeRole:UserRole; activeLawyerId:string; lawyers:Lawyer[]; clients:LegalClient[]; cases:LegalCase[]; deadlines:LegalDeadline[]; publications:DjePublication[]; feeAgreements:FeeAgreement[]; timeEntries:TimeEntry[]; financials:FinancialEntry[]; documents:LegalDocument[] }
