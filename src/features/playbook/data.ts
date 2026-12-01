/**
 * Playbook de Processos de Resultado (Efettiva Gestão, 19/11/2026) — conteúdo de referência.
 * Fonte única: o PDF do playbook. Nada aqui é inventado: impacto/esforço, fases, quick wins e
 * "como implantar" seguem o documento. O PDF não traz "prazo de resultado" por processo, então ele não existe aqui.
 * O vínculo com o catálogo de 146 processos (`catalog`) é aproximado, definido por nome/objetivo.
 */

export type Level = "Alto" | "Médio" | "Baixo";
export type EffortLevel = "Baixo" | "Médio" | "Alto";

export type Pillar = { n: number; name: string; lever: string; intro: string };

export const FORMULA = "Faturamento = Leads × Conversão × Ticket médio × Frequência de compra";
export const FORMULA_NOTE = "Subir cada fator 10% gera +46% de faturamento (1,1⁴ ≈ 1,46). Por isso não se aposta numa coisa só: se mexe um pouco em todas.";
export const GOLDEN_RULE = "Comece pelos processos de impacto Alto + esforço Baixo (quick wins). Eles pagam a consultoria nos primeiros 30 dias e compram a confiança para implantar o resto.";

export const PILLARS: Pillar[] = [
  { n: 0, name: "Diagnóstico e linha de base", lever: "Todas (sem isso não dá para provar resultado)", intro: "Sem a \"foto do antes\" você não consegue provar resultado, e sem provar resultado o cliente cancela. Leva 2 a 3 semanas e transforma opinião em número." },
  { n: 1, name: "Atração e geração de demanda", lever: "Leads", intro: "O objetivo não é \"mais seguidores\", é lead qualificado com origem rastreada e custo conhecido. A meta é ter de 3 a 4 canais previsíveis." },
  { n: 2, name: "Atendimento, velocidade e qualificação", lever: "Conversão", intro: "É aqui que a maioria das PMEs perde mais dinheiro: paga pelo lead e deixa ele esfriar. Responder em até 5 minutos é o quick win número 1." },
  { n: 3, name: "Processo de vendas e conversão", lever: "Conversão e ticket", intro: "Tirar a venda da cabeça do vendedor e colocar num processo repetível. O maior vazamento costuma ser o orçamento enviado e nunca cobrado." },
  { n: 4, name: "Gestão do time comercial", lever: "Conversão", intro: "Processo sem gestão morre em 60 dias. Garante que o time execute o que foi desenhado mesmo quando o consultor não está lá." },
  { n: 5, name: "Pós-venda, retenção, recompra e indicação", lever: "Frequência e indicação", intro: "Vender de novo para quem já comprou custa muito menos que conquistar cliente novo. É o pilar que gera resultado mais rápido com menos investimento." },
  { n: 6, name: "Oferta, preço e margem", lever: "Ticket e margem", intro: "Vender mais com margem ruim só acelera o prejuízo. Um ajuste de preço ou de mix costuma render mais lucro que dobrar o volume de leads." },
  { n: 7, name: "CRM, dados, automação e IA", lever: "Todas (é a infraestrutura)", intro: "A infraestrutura que faz os outros pilares funcionarem sem depender da memória de ninguém." },
  { n: 8, name: "Painel de indicadores", lever: "Todas (é o placar)", intro: "Com 12 indicadores você enxerga a empresa inteira. Os de esforço são semanais; os de resultado, mensais." },
];

export type PhaseCode = "EXPLORACAO" | "LAPIDACAO" | "ESCALA" | "EXTRACAO";

/** Fases e janelas do playbook (0–180 dias). `criteria` é o critério de avanço, texto do playbook. */
export const PLAYBOOK_PHASES: { code: PhaseCode; name: string; window: string; criteria: string; focus: string }[] = [
  { code: "EXPLORACAO", name: "Exploração", window: "Semanas 1–3", focus: "Todo o pilar 0. Quick wins em paralelo: 2.1 (SLA), 3.3 (resgate de orçamentos), 5.1 (reativação), 1.2 (Google Perfil)", criteria: "Linha de base aprovada e plano de 90 dias assinado; primeira venda gerada pelos quick wins" },
  { code: "LAPIDACAO", name: "Lapidação", window: "Mês 1–3", focus: "CRM (7.1, 7.2) · funil, follow-up, roteiro, proposta, objeções (3.1, 3.2, 3.4–3.6) · atendimento (2.2–2.6) · metas, rituais, atividades (4.1–4.3) · indicação e régua (5.3, 5.5) · origem (1.1)", criteria: "CRM com 100% dos leads; SLA batido 4 semanas seguidas; follow-up rodando em todas as propostas" },
  { code: "ESCALA", name: "Escala", window: "Mês 4–6", focus: "Canais pagos, outbound, parcerias (1.3–1.5, 1.7, 1.8) · integrações, conversão offline, painel, automações (7.3–7.6) · IA (2.7) · treino, variável, campanhas (4.4, 4.5, 4.8) · recompra, cross-sell (5.2, 5.4) · pacotes, oferta (6.3, 6.4)", criteria: "CAC e conversão estáveis por 2 meses; aumento de verba sem queda de conversão" },
  { code: "EXTRACAO", name: "Extração", window: "Mês 6+", focus: "Margem e preço (6.1, 6.2, 6.5–6.7) · recorrência, contas-chave (5.6, 5.7) · dono fora, contratação, carreira (4.6, 4.10–4.12) · conteúdo, SEO (1.9, 1.12) · ERP (7.10)", criteria: "Metas do ciclo batidas → novas metas e novo ciclo; renovação do contrato" },
];

const PHASE_PROCESSES: Record<PhaseCode, string[]> = {
  EXPLORACAO: ["0.1", "0.2", "0.3", "0.4", "0.5", "0.6", "0.7", "0.8", "0.9", "2.1", "3.3", "5.1", "1.2"],
  LAPIDACAO: ["7.1", "7.2", "3.1", "3.2", "3.4", "3.5", "3.6", "2.2", "2.3", "2.4", "2.5", "2.6", "4.1", "4.2", "4.3", "5.3", "5.5", "1.1"],
  ESCALA: ["1.3", "1.4", "1.5", "1.7", "1.8", "7.3", "7.4", "7.5", "7.6", "2.7", "4.4", "4.5", "4.8", "5.2", "5.4", "6.3", "6.4"],
  EXTRACAO: ["6.1", "6.2", "6.5", "6.6", "6.7", "5.6", "5.7", "4.6", "4.10", "4.11", "4.12", "1.9", "1.12", "7.10"],
};

export type PlaybookProcess = {
  code: string; // "3.2"
  pillar: number;
  name: string;
  impact: Level;
  effort: EffortLevel;
  howTo: string;
  phase: PhaseCode | null; // null = o playbook não indica fase
  quickWin: boolean; // impacto Alto + esforço Baixo (regra de ouro)
  catalog: string[]; // códigos aproximados no catálogo de 146 processos
};

type Raw = [code: string, name: string, impact: Level, effort: EffortLevel, catalog: string, howTo: string];

const RAW: Raw[] = [
  // ── Pilar 0 ──
  ["0.1", "Raio-X do funil", "Alto", "Baixo", "D01,D02", "Levante dos últimos 3 a 6 meses: leads por origem, atendimentos, orçamentos enviados, vendas, ticket médio, tempo de ciclo. Se a empresa não tem o dado, isso já é o primeiro achado (e vende o pilar 7)."],
  ["0.2", "Linha de base congelada", "Alto", "Baixo", "", "Documento de 1 página com os números de partida, assinado/aprovado pelo dono. Todo relatório futuro compara com ele."],
  ["0.3", "Unit economics (CAC, LTV, margem)", "Alto", "Médio", "F07,L06", "Calcule CAC (quanto custa conquistar 1 cliente), LTV (quanto ele deixa ao longo da vida), margem de contribuição e payback. Regra prática: LTV/CAC abaixo de 3 indica que a empresa compra cliente caro ou não retém."],
  ["0.4", "Curva ABC e RFM da base de clientes", "Alto", "Médio", "D03,D04,C02", "Exporte a base de vendas e classifique clientes por Recência, Frequência e Valor. Normalmente 20% dos clientes dão 60–80% do faturamento, e existe uma mina de inativos parados."],
  ["0.5", "Cliente oculto", "Alto", "Baixo", "", "Mande WhatsApp, ligue e preencha formulário como cliente. Meça tempo de 1ª resposta, se fizeram perguntas, se mandaram preço seco, se teve follow-up. Grave prints: é a evidência mais poderosa para mostrar ao dono."],
  ["0.6", "Entrevistas de ganho e perda", "Médio", "Baixo", "D05,V10", "Ligue para 5 clientes que compraram e 5 que não compraram. Pergunte: por que escolheu (ou não), o que quase fez desistir, como nos achou."],
  ["0.7", "Raio-X da concorrência", "Médio", "Baixo", "D07", "Preços, ofertas, garantias, avaliações no Google e anúncios ativos na Biblioteca de Anúncios da Meta. Faça cliente oculto em 2 concorrentes também."],
  ["0.8", "Mapa de vazamentos + priorização ICE", "Alto", "Baixo", "D09,D10", "Liste onde o dinheiro escapa e dê nota de 1 a 10 em Impacto, Confiança e Facilidade. Ordene pela média: isso vira o backlog do projeto."],
  ["0.9", "Plano de ação 90 dias com metas assinadas", "Alto", "Baixo", "D10,A05", "3 a 5 metas numéricas (ex.: tempo de resposta de 4h para 10 min; conversão de orçamento de 15% para 25%), responsável por cada ação e data. O dono aprova por escrito."],
  // ── Pilar 1 ──
  ["1.1", "Rastreamento de origem de todo lead", "Alto", "Baixo", "M10", "Todo lead entra com origem: UTM nos links, link de WhatsApp diferente por canal (wa.me com mensagem pré-preenchida tipo \"Vi no Instagram\"), campo obrigatório \"como nos conheceu\" no CRM. Sem isso não dá para saber onde investir."],
  ["1.2", "Google Perfil da Empresa + rotina de avaliações", "Alto", "Baixo", "M03,M09", "Categorias certas, fotos reais, horário, produtos/serviços, posts semanais. Rotina de pedir avaliação em todo cliente satisfeito (link direto + mensagem pronta) e responder 100% das avaliações. É o canal mais barato para negócio local."],
  ["1.3", "Meta Ads com objetivo de lead/mensagem", "Alto", "Médio", "M05", "Campanhas de mensagem ou formulário, criativos falando da dor do cliente (não do produto), 3 a 5 criativos testados por vez, verba mínima para sair do aprendizado. Otimize por custo por lead qualificado, não por custo por lead."],
  ["1.4", "Google Ads de pesquisa (fundo de funil)", "Alto", "Médio", "M05,M03", "Pega quem já está procurando (ex.: \"dentista implante rio preto\"). Palavras de intenção, negativas fortes, extensões de chamada e local. Geralmente converte mais que Meta para serviço urgente."],
  ["1.5", "Remarketing e públicos da própria base", "Médio", "Baixo", "M05,M07", "Suba a lista de clientes e leads no Meta/Google para reimpactar, excluir quem já comprou e criar públicos semelhantes (lookalike) dos melhores clientes da curva A."],
  ["1.6", "Oferta de captação + landing page", "Médio", "Médio", "M06,M02", "Algo de valor percebido alto e custo baixo para trocar pelo contato: avaliação gratuita, orçamento em 24h, diagnóstico, amostra, aula experimental. Landing page de 1 dobra com prova social e um botão só."],
  ["1.7", "Prospecção ativa (outbound) para clientes B2B", "Alto", "Médio", "P01,P04,P05", "Definir ICP, montar lista (Google Maps, LinkedIn, CNPJ por CNAE), cadência de 8 a 12 toques em 3 semanas (ligação + WhatsApp + e-mail + LinkedIn), meta diária de atividades."],
  ["1.8", "Parcerias e canais indiretos", "Alto", "Médio", "X07,P09", "Mapear empresas que vendem para o mesmo cliente sem concorrer (arquiteto ↔ loja de móveis; contador ↔ software; imobiliária ↔ energia solar). Acordo de indicação com comissão ou troca, material pronto e follow-up mensal com o parceiro."],
  ["1.9", "Conteúdo de autoridade com calendário", "Médio", "Médio", "M04", "Calendário com 3 tipos: educa (resolve dúvida), prova (caso, depoimento, bastidor) e oferta (chamada clara). Sem chamada para ação, conteúdo não vira lead."],
  ["1.10", "Lista de transmissão / comunidade no WhatsApp", "Médio", "Baixo", "", "Base própria que não depende de algoritmo: novidades, ofertas relâmpago, lançamentos. Frequência controlada (1–2 por semana) para não queimar."],
  ["1.11", "Eventos, feiras e ações locais", "Médio", "Médio", "", "Feiras do setor, palestra em associação comercial, workshop no próprio espaço, ação com parceiro. Todo evento precisa ter captura de contato e follow-up em 48h."],
  ["1.12", "SEO local e site que converte", "Médio", "Alto", "M02,M03", "Site rápido, com página por serviço/bairro, WhatsApp visível, depoimentos e pixel instalado. Resultado lento, mas reduz dependência de anúncio no longo prazo."],
  // ── Pilar 2 ──
  ["2.1", "SLA de primeira resposta (5 min)", "Alto", "Baixo", "V01", "Regra escrita: lead novo respondido em até 5 min no horário comercial; fora do horário, mensagem automática que já qualifica e agenda retorno. Medir o tempo médio toda semana e expor no painel."],
  ["2.2", "Central única multiatendente", "Alto", "Médio", "", "WhatsApp API oficial ou Chatwoot/Evolution API com vários atendentes no mesmo número, etiquetas por etapa e histórico. Acaba com \"o lead estava no celular do vendedor que saiu\"."],
  ["2.3", "Script de primeiro atendimento", "Alto", "Baixo", "V01,V02", "Estrutura em 4 passos: acolher pelo nome → fazer 3 a 5 perguntas de diagnóstico → resumir a necessidade → propor o próximo passo (visita, reunião, orçamento personalizado). Proibido mandar preço seco sem entender a necessidade."],
  ["2.4", "Critérios de qualificação + lead scoring", "Alto", "Baixo", "P06", "Defina com o dono o que é lead bom: tem necessidade real, tem orçamento, decide ou influencia, tem prazo. Dê pontos (0–100) e trate diferente: lead quente vai para o melhor vendedor na hora; lead frio vai para nutrição automática."],
  ["2.5", "Agendamento direto com lembretes (anti no-show)", "Alto", "Baixo", "P07", "Link de agenda ou agendamento pelo próprio atendente, confirmação na hora, lembrete 24h e 2h antes com opção de remarcar. Clínicas costumam ter 20–30% de no-show; dá para cortar pela metade."],
  ["2.6", "Monitoria semanal de conversas", "Alto", "Baixo", "", "Toda semana, pegar 10 conversas aleatórias e dar nota numa ficha (tempo, perguntas, próximo passo, follow-up). Devolver feedback individual. É o que mais muda a qualidade do time em pouco tempo."],
  ["2.7", "Assistente de IA para triagem 24h", "Alto", "Médio", "T05", "Agente no WhatsApp (n8n + LLM) que responde 24h, faz as perguntas de qualificação, agenda e passa para o humano com resumo. Ideal para quem recebe muito lead fora do horário."],
  ["2.8", "Biblioteca de respostas e mídias", "Médio", "Baixo", "", "Respostas rápidas para as 20 dúvidas mais comuns, fotos, vídeos curtos, cases, depoimentos e áudios modelo. Padroniza e acelera."],
  ["2.9", "Distribuição de leads entre vendedores", "Médio", "Baixo", "", "Rodízio (round robin), por especialidade ou por desempenho. Regra de redistribuição: lead não atendido em X minutos passa para outro."],
  ["2.10", "Separar pré-vendas (SDR) de fechamento", "Médio", "Médio", "G01", "Quando o volume passa de ~150 leads/mês, uma pessoa qualifica e agenda, outra fecha. Cada um tem meta própria (reuniões agendadas × vendas)."],
  // ── Pilar 3 ──
  ["3.1", "Funil com etapas e critérios de saída", "Alto", "Médio", "T02", "5 a 7 etapas (ex.: Novo → Qualificado → Reunião/visita → Proposta → Negociação → Ganho/Perdido). Cada etapa tem um critério objetivo para avançar (\"só vai para Proposta quem fez reunião e confirmou orçamento\"). Sem critério, o funil vira wishlist."],
  ["3.2", "Cadência de follow-up de orçamento", "Alto", "Baixo", "V05", "Sequência fixa depois de enviar orçamento: D+1 (confirmar recebimento e tirar dúvida), D+3 (prova social/case), D+7 (ligação), D+14 (condição ou novidade), D+30 (\"posso encerrar?\"). Cada toque agrega algo, nunca só \"e aí, viu?\". Tarefa automática no CRM."],
  ["3.3", "Resgate de orçamentos perdidos", "Alto", "Baixo", "V11", "Puxar todos os orçamentos dos últimos 6–12 meses que não fecharam e fazer uma campanha: ligação + WhatsApp com motivo para voltar (nova condição, novo produto, agenda aberta). Gera venda na primeira semana de projeto."],
  ["3.4", "Roteiro de reunião/visita consultiva", "Alto", "Baixo", "V02,V03", "SPIN: Situação (como é hoje), Problema (o que incomoda), Implicação (quanto isso custa), Necessidade (como seria resolvido). O cliente fala 70% do tempo. Só depois apresenta solução ligada às dores que ele mesmo disse."],
  ["3.5", "Proposta padrão focada em valor", "Alto", "Baixo", "V04", "Modelo com: resumo da dor do cliente nas palavras dele, solução, o que está incluso, prova social, garantia, investimento, validade e próximo passo. Apresentar ao vivo (ou em vídeo) sempre que possível, nunca só jogar o PDF."],
  ["3.6", "Matriz de objeções", "Alto", "Baixo", "V06", "Listar as 10 objeções mais comuns com o time (\"tá caro\", \"vou pensar\", \"vou ver com meu sócio\") e escrever a resposta de cada uma. Treinar em roleplay semanal."],
  ["3.7", "Upsell, cross-sell e 3 opções de pacote", "Alto", "Baixo", "C06,C07", "Apresentar sempre 3 pacotes (básico, recomendado, completo): a maioria escolhe o do meio e o ticket sobe. No fechamento, oferecer complemento (\"quem leva X costuma levar Y\")."],
  ["3.8", "Política de desconto com alçada", "Alto", "Baixo", "V08,L05", "Vendedor tem alçada até X%, acima disso só com gerente, e todo desconto exige contrapartida (pagamento à vista, contrato maior, indicação). Protege margem e acaba com o \"desconto por padrão\"."],
  ["3.9", "Registro e análise de motivos de perda", "Médio", "Baixo", "V10", "Campo obrigatório ao marcar Perdido (preço, prazo, concorrente, sem retorno, sem perfil). Revisão mensal: se 50% perde por \"sem retorno\", o problema é follow-up, não preço."],
  ["3.10", "Prova social no processo de venda", "Médio", "Baixo", "M09", "Pasta com depoimentos em vídeo, prints, cases com números e fotos de antes/depois, organizados por objeção. O vendedor manda o case certo na hora certa."],
  ["3.11", "Proposta e apresentação em vídeo", "Médio", "Baixo", "", "Vídeo de 2–3 minutos explicando a proposta com a tela compartilhada. Aumenta a taxa de abertura e diferencia na hora."],
  ["3.12", "Playbook comercial próprio do cliente", "Alto", "Médio", "G04", "Consolidar tudo acima num documento da empresa (scripts, cadências, objeções, propostas). É o ativo que fica quando a consultoria sai e o que faz o processo sobreviver à troca de vendedor."],
  // ── Pilar 4 ──
  ["4.1", "Meta desdobrada por vendedor", "Alto", "Baixo", "G07", "De trás para frente: meta de faturamento ÷ ticket = vendas; vendas ÷ conversão = propostas; propostas ÷ taxa = reuniões; reuniões ÷ taxa = leads/contatos. Cada vendedor sabe quantas atividades precisa fazer por dia."],
  ["4.2", "Rituais comerciais (diário, semanal, mensal)", "Alto", "Baixo", "A02,A03,A04", "Diária de 15 min em pé (o que fiz, o que vou fazer, onde travei); semanal de 1h revisando o funil negócio a negócio; mensal de resultado com números contra meta. Mesmo dia, mesmo horário, com pauta fixa."],
  ["4.3", "Gestão por atividades", "Alto", "Baixo", "P10", "Resultado é consequência; o que se gerencia é esforço (ligações, follow-ups, reuniões, propostas). Se o vendedor bate atividade e não bate venda, o problema é técnica; se não bate atividade, é disciplina."],
  ["4.4", "Treinamento contínuo + roleplay", "Alto", "Baixo", "G05", "30 min por semana: um vendedor faz o papel do cliente, outro vende, o time dá feedback. Tema da semana tirado da monitoria (2.6) e dos motivos de perda (3.9)."],
  ["4.5", "Remuneração variável alinhada", "Alto", "Médio", "G08", "Comissão escalonada (sobe quando bate meta), bônus por margem (não só por volume) e por recorrência/recompra. Remunerar o que a empresa quer que aconteça; comissão só por volume incentiva desconto."],
  ["4.6", "Tirar o dono do operacional de vendas", "Alto", "Médio", "G01", "Em muitas PMEs o dono é o melhor vendedor e o gargalo. Documentar como ele vende (gravar reuniões), transferir para o time e deixá-lo só nas vendas estratégicas e na gestão."],
  ["4.7", "Reunião individual (1:1) quinzenal", "Médio", "Baixo", "G06", "20 a 30 min com cada vendedor: números dele, uma coisa para melhorar, uma coisa que está indo bem, compromisso para a próxima quinzena."],
  ["4.8", "Ranking, gamificação e campanhas", "Médio", "Baixo", "", "Painel visível com ranking de atividades e vendas; campanhas mensais com prêmio simples (folga, jantar, bônus). Funciona melhor com metas de equipe junto com as individuais."],
  ["4.9", "Papéis e responsabilidades claros", "Médio", "Baixo", "G01", "Quem atende, quem qualifica, quem fecha, quem faz pós-venda, quem atualiza o CRM. Uma matriz simples (responsável / aprova / informado) evita o \"achei que era com ele\"."],
  ["4.10", "Recrutamento e seleção de vendedores", "Médio", "Médio", "G02", "Perfil escrito da vaga, anúncio que filtra, entrevista estruturada e um teste prático (simulação de ligação ou WhatsApp). Contratar pelo teste, não pela conversa."],
  ["4.11", "Onboarding de vendedor em 30 dias", "Médio", "Médio", "G03", "Semana 1 produto e cliente, semana 2 playbook e CRM, semana 3 acompanha o melhor vendedor, semana 4 vende com supervisão. Ninguém pega lead quente sem passar por isso."],
  ["4.12", "Plano de carreira comercial", "Baixo", "Médio", "G10", "Níveis (júnior, pleno, sênior, líder) com critérios objetivos de promoção. Reduz rotatividade, que é cara em vendas."],
  // ── Pilar 5 ──
  ["5.1", "Campanha de reativação de inativos", "Alto", "Baixo", "C05", "Do RFM (0.4), separe quem comprou e sumiu há mais de 1 ciclo. Campanha de 3 toques (mensagem pessoal → oferta de retorno → ligação) com motivo claro e prazo. Costuma ser o primeiro resultado em dinheiro do projeto."],
  ["5.2", "Recompra programada pelo ciclo de consumo", "Alto", "Baixo", "C04", "Descubra o ciclo de cada produto/serviço (limpeza dental 6 meses, remédio de pet 30 dias, manutenção 12 meses) e programe o contato alguns dias antes do vencimento. Tarefa automática no CRM."],
  ["5.3", "Programa de indicação estruturado", "Alto", "Baixo", "R09,P09", "Recompensa clara para quem indica e para o indicado, pedido no momento de maior satisfação, link ou código para rastrear e agradecimento público. Pedir indicação vira etapa obrigatória do processo."],
  ["5.4", "Cross-sell para a base", "Alto", "Baixo", "C06", "Mapear \"quem comprou A tende a precisar de B\" e fazer campanhas segmentadas. Ex.: quem fez implante → clareamento; quem comprou cozinha → dormitório."],
  ["5.5", "Régua de relacionamento pós-venda", "Alto", "Médio", "R03", "Sequência padrão: D+1 agradecimento, D+7 \"está tudo certo?\", D+30 pesquisa e pedido de avaliação no Google, aniversário, data de recompra. Parte automática, parte humana."],
  ["5.6", "Modelo de recorrência (plano, assinatura, clube)", "Alto", "Alto", "X06", "Transformar venda avulsa em receita mensal: plano de manutenção, assinatura, clube de benefícios, contrato anual. É a mudança que mais aumenta o valor da empresa, mas exige desenho de oferta (pilar 6)."],
  ["5.7", "Gestão de contas-chave (B2B)", "Alto", "Médio", "C09", "Os 20% que dão 80% ganham responsável dedicado, reunião trimestral de resultados e plano de crescimento da conta."],
  ["5.8", "NPS com ação nos detratores", "Médio", "Baixo", "R05", "Uma pergunta (\"de 0 a 10, quanto recomendaria?\") + por quê. Detrator (0–6) recebe ligação em 48h; promotor (9–10) recebe pedido de avaliação e indicação."],
  ["5.9", "Onboarding do cliente (primeira experiência)", "Médio", "Baixo", "R02", "A primeira experiência define se ele volta: boas-vindas, o que esperar, próximos passos, contato direto. Principalmente para serviços longos (obra, tratamento, curso)."],
  ["5.10", "Tratamento de reclamações com SLA", "Médio", "Baixo", "R04", "Canal definido, resposta em até 24h, responsável e registro. Reclamação bem resolvida gera mais lealdade do que nenhuma reclamação."],
  ["5.11", "Captura de depoimentos e cases", "Médio", "Baixo", "M09", "Rotina de pedir vídeo curto ou print a cada cliente satisfeito, com autorização. Alimenta o pilar 1 (anúncios) e o pilar 3 (prova social)."],
  ["5.12", "Fidelidade ou cashback", "Médio", "Médio", "R08", "Crédito para a próxima compra com validade curta. Funciona bem em varejo, pet, food, estética."],
  ["5.13", "Alerta de risco de cancelamento", "Médio", "Médio", "R06,R07", "Para negócios recorrentes: sinais como queda de uso, atraso de pagamento, reclamação. Quando aparecer, ação proativa antes do cliente pedir para sair."],
  // ── Pilar 6 ──
  ["6.1", "Margem por produto, serviço e canal", "Alto", "Médio", "L01,L02", "Planilha com custo direto, impostos, comissão, taxa de cartão e frete de cada item. Classifique: alta margem e alto volume (empurrar), alta margem e baixo volume (promover), baixa margem e alto volume (revisar preço), baixa e baixa (cortar)."],
  ["6.2", "Revisão de precificação", "Alto", "Médio", "L03,L04", "Cruzar 3 referências: custo + margem desejada, preço da concorrência e valor percebido pelo cliente (o que ele perde se não resolver)."],
  ["6.3", "Pacotes, combos e ancoragem", "Alto", "Baixo", "L07", "Montar opções básico/recomendado/completo, com o completo servindo de âncora. Combos que juntam item de alta margem com item que atrai."],
  ["6.4", "Oferta forte: garantia, bônus, condição", "Alto", "Baixo", "", "Garantia que tira o risco do cliente, bônus que custa pouco e vale muito, prazo ou condição especial real. Pergunta guia: \"por que comprar agora e comprar de nós?\"."],
  ["6.5", "Produto de entrada e escada de valor", "Alto", "Médio", "", "Produto de entrada barato e fácil de comprar (avaliação, kit, primeira sessão) que leva ao produto principal e depois ao recorrente/premium. Reduz o atrito da primeira compra."],
  ["6.6", "Proposta única de valor", "Alto", "Médio", "E03", "Uma frase que diz para quem é, que problema resolve e por que é diferente. Usada em anúncio, site, script e proposta. Sem isso a empresa compete só por preço."],
  ["6.7", "CAC por canal × margem", "Alto", "Baixo", "L06", "Quanto custa um cliente em cada canal e quanto ele deixa de margem. Canal que não se paga em até 2–3 compras é revisado ou cortado; verba vai para o que paga."],
  ["6.8", "Condições de pagamento que destravam", "Médio", "Baixo", "L10", "Parcelamento sem juros embutido no preço, desconto no Pix, recorrência no cartão, financiamento parceiro. Muitas vendas morrem no \"cabe no bolso?\", não no preço total."],
  ["6.9", "Reajuste periódico de preço", "Médio", "Baixo", "L03", "Calendário anual de reajuste, comunicado com antecedência. PME costuma ficar anos sem reajustar e perder margem para a inflação."],
  // ── Pilar 7 ──
  ["7.1", "Implantação de CRM", "Alto", "Médio", "T02", "Escolher pelo tamanho e canal (RD Station CRM, Pipedrive, Kommo para quem vende por WhatsApp, HubSpot gratuito ou CRM próprio). Configurar funil (3.1), campos obrigatórios (origem, motivo de perda), importar base e treinar o time."],
  ["7.2", "Regras de uso e higiene do CRM", "Alto", "Baixo", "T02", "\"Se não está no CRM, não aconteceu\": todo lead registrado, toda conversa com próxima tarefa, nenhum negócio parado sem data. Gestor confere na reunião semanal e o variável depende do CRM atualizado."],
  ["7.3", "Integração anúncio → CRM", "Alto", "Médio", "T04", "Leads de formulário Meta/Google e de WhatsApp caem direto no CRM com origem e campanha, via integração nativa ou n8n. Elimina planilha manual e lead esquecido."],
  ["7.4", "Conversão offline (devolver vendas ao Meta/Google)", "Alto", "Médio", "", "Enviar de volta ao Meta (API de Conversões) e ao Google quais leads viraram venda e de quanto. O algoritmo passa a buscar comprador, não curioso, e o custo por venda cai."],
  ["7.5", "Painel comercial semanal", "Alto", "Médio", "A01,T09", "Dashboard com os indicadores do pilar 8, atualizado automaticamente. O dono olha em 2 minutos e sabe onde está o problema."],
  ["7.6", "Automações de follow-up e réguas", "Alto", "Médio", "T04", "n8n disparando: tarefas de follow-up (3.2), régua pós-venda (5.5), lembrete de recompra (5.2), alerta de lead sem resposta (2.1), aviso de negócio parado há X dias."],
  ["7.7", "IA de apoio ao vendedor", "Médio", "Médio", "T07", "Resumo automático das conversas, sugestão de resposta, análise de ligações gravadas, geração de proposta a partir das notas. Aumenta produtividade do time pequeno."],
  ["7.8", "Segmentação da base", "Médio", "Baixo", "T01,C02", "Etiquetas por perfil, produto comprado, estágio e RFM para disparar campanhas certas para cada grupo, em vez de \"mensagem para todo mundo\"."],
  ["7.9", "LGPD básica (consentimento e descadastro)", "Médio", "Baixo", "T12", "Registrar consentimento, oferecer opção de sair das listas, não comprar listas de contatos pessoais. Protege o cliente e evita bloqueio de número no WhatsApp."],
  ["7.10", "Integração com ERP/financeiro", "Médio", "Alto", "T03", "Integrar vendas do CRM com faturamento para ter LTV, recompra e margem reais sem retrabalho. Projeto maior, bom para fase Escala."],
];

const phaseOf = (code: string): PhaseCode | null =>
  (Object.entries(PHASE_PROCESSES).find(([, codes]) => codes.includes(code))?.[0] as PhaseCode | undefined) ?? null;

export const PLAYBOOK_PROCESSES: PlaybookProcess[] = RAW.map(([code, name, impact, effort, catalog, howTo]) => ({
  code,
  pillar: Number(code.split(".")[0]),
  name,
  impact,
  effort,
  howTo,
  phase: phaseOf(code),
  quickWin: impact === "Alto" && effort === "Baixo",
  catalog: catalog ? catalog.split(",") : [],
}));

export function playbookByCatalog(catalogCode: string): PlaybookProcess[] {
  return PLAYBOOK_PROCESSES.filter((p) => p.catalog.includes(catalogCode));
}

export const SEGMENT_QUICK_WINS: { segment: string; leak: string; wins: string[] }[] = [
  { segment: "Escolas e cursos", leak: "Visita feita e matrícula não cobrada; rematrícula só no fim do ano", wins: ["3.2", "5.1", "5.3"] },
  { segment: "Clínicas high-ticket (odonto, estética, oftalmo)", leak: "Orçamento de tratamento parado; no-show alto", wins: ["3.3", "2.5", "6.8"] },
  { segment: "Energia solar", leak: "Lead esfria entre visita técnica e proposta; demora para enviar proposta", wins: ["2.1", "3.11", "1.8"] },
  { segment: "Distribuidores e atacado B2B", leak: "Carteira sem cobertura; clientes param de comprar sem ninguém notar", wins: ["0.4", "5.2", "5.4"] },
  { segment: "Móveis planejados", leak: "Projeto feito de graça e cliente some; desconto alto para fechar", wins: ["3.8", "3.2", "1.8"] },
  { segment: "Imobiliárias", leak: "Leads de portal sem resposta rápida; corretor dono do contato", wins: ["2.1", "2.2", "2.7"] },
  { segment: "Materiais de construção", leak: "Orçamento de balcão sem retorno; cliente de obra não volta", wins: ["3.3", "5.1", "5.7"] },
  { segment: "Provedores de internet", leak: "Cancelamento alto; pouca venda de upgrade", wins: ["5.13", "5.4", "5.3"] },
];

export const SEGMENT_TIP = "No segmento de materiais de construção e distribuição, fale em \"processo\", \"reativar cliente parado\" e \"não perder venda\"; evite \"marketing digital\".";

/** Painel de 12 indicadores (pilar 8). `system` indica se o sistema já calcula (código da métrica) ou não. */
export const PLAYBOOK_INDICATORS: { stage: string; name: string; how: string; freq: string; alert: string; system: string | null; note?: string }[] = [
  { stage: "Atração", name: "Leads por origem", how: "Contagem no CRM por canal", freq: "Semanal", alert: "Mais de 70% vindo de 1 canal só", system: null },
  { stage: "Atração", name: "Custo por lead qualificado", how: "Investimento ÷ leads qualificados", freq: "Semanal", alert: "Subindo 3 semanas seguidas", system: null },
  { stage: "Atendimento", name: "Tempo da 1ª resposta", how: "Média entre entrada e 1ª resposta", freq: "Semanal", alert: "Acima de 15 min no horário comercial", system: null },
  { stage: "Atendimento", name: "Taxa de agendamento", how: "Reuniões/visitas ÷ leads qualificados", freq: "Semanal", alert: "Abaixo de 30%", system: null },
  { stage: "Atendimento", name: "Comparecimento", how: "Compareceram ÷ agendados", freq: "Semanal", alert: "Abaixo de 75%", system: null },
  { stage: "Vendas", name: "Conversão de proposta", how: "Vendas ÷ propostas enviadas", freq: "Mensal", alert: "Abaixo de 20%", system: "QUOTE_CONVERSION", note: "O sistema usa ganhos ÷ (ganhos + perdidos)" },
  { stage: "Vendas", name: "Ticket médio", how: "Faturamento ÷ nº de vendas", freq: "Mensal", alert: "Caindo com volume estável", system: "AVG_ORDER_VALUE" },
  { stage: "Vendas", name: "Ciclo de venda", how: "Dias entre 1º contato e fechamento", freq: "Mensal", alert: "Aumentando", system: null },
  { stage: "Vendas", name: "Follow-ups por proposta", how: "Toques registrados ÷ propostas", freq: "Semanal", alert: "Menos de 3", system: null, note: "Há só o alerta de orçamentos parados" },
  { stage: "Pós-venda", name: "Taxa de recompra", how: "Clientes que compraram 2+ vezes ÷ total", freq: "Mensal", alert: "Abaixo do ciclo esperado", system: null, note: "Há inativos e frequência de compra" },
  { stage: "Pós-venda", name: "NPS", how: "% promotores − % detratores", freq: "Trimestral", alert: "Abaixo de 50", system: null },
  { stage: "Negócio", name: "CAC e LTV/CAC", how: "Custo comercial ÷ novos clientes; LTV ÷ CAC", freq: "Mensal", alert: "LTV/CAC abaixo de 3", system: null },
];

export const IMPACT_RANK: Record<Level, number> = { Alto: 3, Médio: 2, Baixo: 1 };
