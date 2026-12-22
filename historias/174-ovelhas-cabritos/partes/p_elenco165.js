// ——— [165] ELENCO: NENHUM cartão novo (regra 191): JESUS, PEDRO e JOÃO (os de 139/148), HANANIAS (o de 159, aqui o 3º discípulo) e a MULTIDÃO com os cartões já
//   aprovados do motor (povo1, vizinha, povo2, vizinho, homem, f1, s1, moco, f2, falador, servo, colega, pai). Os POBRES sem estereótipo: o "pobre em espírito" é o
//   povo1 (o velho de túnica simples, SEM a juta remendada do cartão 'pobre'), e o 'pobre' de 108/128 nunca aparece. PELES (PE): quem rejeita, cochicha ou briga
//   (colega, pai, falador, misael) fica na MESMA faixa dos outros (a média deles 159,2 contra 152,0 dos demais: nunca mais escuros); os mais escuros do elenco são
//   Hananias (discípulo) e o moço "puro de coração" (nenhum "mau" marcado pela pele).
const DISC3 = ['pedro', 'joao', 'hananias'];
const MULT165 = ['povo1', 'vizinha', 'povo2', 'vizinho', 'homem', 'f1', 's1', 'moco', 'f2', 'falador', 'servo', 'colega', 'pai'];
const REJ165 = ['colega', 'pai', 'falador', 'misael'];   // os que rejeitam, cochicham ou brigam (PE: nunca mais escuros que os outros)
const POBRE165 = 'povo1';
// [r1] os dois que REJEITAM (21/23) com figurinos que NÃO repetem nenhum bem-aventurado (o colega era quase o moço/o manso: turbante e verde; o pai era o povo1/s1:
//   grisalho e roxo): o colega SEM turbante, túnica OCRE; o pai de cabelo e barba ESCUROS, túnica VINHO. A PELE de cada um fica a MESMA (PE não muda)
Object.assign(ELENCO.colega, { manto: '#a8782e', barra: '#e8d8b0', faixa: '#5a4030', cabelo: '#2a1d16' }); delete ELENCO.colega.turbante;
Object.assign(ELENCO.pai, { manto: '#6e3448', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', barba: '#2a1d16' });
// [r1] o "pobre em espírito" (povo1) SEM barba: as duas mãos em concha à altura do peito (acima do 2/3 do cinto ao queixo, regra 197) ficavam a < 3% da barba (regra 199)
delete ELENCO.povo1.barba;
// [r3 · conferência] a túnica do povo1 de roxo #6a5a86 (L 100) para um roxo ESCURO #43375e (L 63, o mesmo matiz): com o exterior da tigela em marrom de madeira
//   #a8693a (L 118,5) longe da pele (≥ 40, regra 55/TG_PELE), a A1 (objeto ≥ 40 da roupa de quem segura) não cabia entre a túnica (100) e a pele (167–192).
//   Muda o figurino em TODOS os planos dele (01 e o 09), não só no 09.
Object.assign(ELENCO.povo1, { manto: '#43375e' });
