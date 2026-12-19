import type { Certification } from '@/lib/schema';

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Cloud Practitioner (CLF-C02)',
    price: 'US$ 100',
    priority: 'Alta',
    when: 'Q2',
    note: 'Ao passar, 50% de desconto no próximo exame AWS',
  },
  {
    name: 'EF SET (inglês)',
    price: 'Grátis',
    priority: 'Alta',
    when: 'Q1 e Q4',
    note: 'Coloque o nível CEFR no LinkedIn',
  },
  {
    name: 'AWS Certified AI Practitioner',
    price: 'US$ 100 (US$ 50 com voucher)',
    priority: 'Média',
    when: 'Q3',
    note: 'Combina com o projeto de IA',
  },
  {
    name: 'AWS Certified Developer – Associate',
    price: 'US$ 150 (US$ 75 com voucher)',
    priority: 'Média',
    when: 'Q4',
    note: 'Para mirar pleno',
  },
  {
    name: 'Microsoft Azure Fundamentals (AZ-900)',
    price: 'só com voucher grátis',
    priority: 'Baixa',
    when: '—',
    note: 'Azure pesa menos que AWS nas vagas',
  },
  {
    name: 'Google Associate Cloud Engineer',
    price: 'US$ 125',
    priority: 'Cortar',
    when: '—',
    note: 'GCP é pouco pedido no perfil',
  },
  {
    name: 'CKAD (Kubernetes)',
    price: 'US$ 445',
    priority: 'Cortar',
    when: '—',
    note: 'Caro e de nível pleno/sênior',
  },
];
