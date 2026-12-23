# NVX Legal Suite

Plataforma client-side para gestão jurídica, processos e operação financeira de escritórios de advocacia.

![React](https://img.shields.io/badge/React-19-149eca) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6) ![Vite](https://img.shields.io/badge/Vite-7-646cff) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4)

## Visão geral

O NVX Legal Suite reúne carteira de processos no padrão CNJ, cálculo de prazos CPC/CLT, triagem de publicações DJE e faturamento de honorários. A experiência de gestão combina referências de Astrea e Projuris com execução 100% client-side, persistência local no navegador e controle de acesso por perfil.

## Módulos implementados

- Dashboard jurídico e exposição de risco.
- Carteira de processos com ficha 360°, andamentos, prazos e documentos A4 com assinatura em Canvas.
- Agenda de prazos e audiências, com calculadora CPC/CLT para dias úteis, feriados nacionais e recesso forense de 20/12 a 20/01.
- Central DJE em Master-Detail, com conversão de publicação em prazo e andamento.
- Timesheet com cronômetro e pré-faturamento de honorários.
- Fluxo financeiro e custas processuais.
- Cadastro de clientes PF/PJ.
- Configurações do escritório, equipe e backup JSON.

## Destaques de engenharia

TypeScript estrito, sem `any`; motor determinístico para contagem de prazos com auditoria dos dias pulados; validação estrutural de CNJ; conversão de DJE em prazo; integração de horas faturadas com lançamentos financeiros; RBAC para Sócio, Advogado e Paralegal; impressão A4 via `@media print`; exportação CSV em UTF-8 com BOM.

## Perfis de acesso

| Recurso | Sócio / Admin | Advogado | Paralegal |
| --- | --- | --- | --- |
| Processos, prazos e publicações | Leitura e edição | Conforme responsabilidade | Consulta e triagem permitida |
| Timesheet | Completo e pré-faturamento | Próprias horas | Próprias horas |
| Financeiro e contratos | Completo | Receitas vinculadas, contratos em leitura | Sem acesso |
| Clientes | CRUD | CRUD | Consulta |
| Configurações e backup | Edição | Leitura | Sem acesso |

## Estrutura do projeto

```text
src/
├── components/
│   ├── cases/          # Carteira, ficha 360°, documentos e assinatura
│   ├── clients/        # Clientes e drawer de cadastro
│   ├── dashboard/      # Visão geral e exposição
│   ├── deadlines/      # Agenda e calculadora processual
│   ├── financial/      # Timesheet, honorários e financeiro
│   ├── layout/         # Sidebar e cabeçalho
│   ├── publications/   # Triagem DJE
│   └── settings/       # Escritório, equipe e backup
├── data/               # Dados de demonstração
├── hooks/              # Store local e persistência
├── types/              # Modelos de domínio
└── utils/              # Prazos, métricas e exportação
```

## Como rodar localmente

```bash
git clone https://github.com/mvneves-dev/nvx-legal-suite.git
cd nvx-legal-suite
npm install
npm run dev
npm run build
```

## Autor

**Marcus Vinícius Neves** · [github.com/mvneves-dev](https://github.com/mvneves-dev)
