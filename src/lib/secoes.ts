export type Secao = {
  id: string
  rotulo: string
  descricao: string
}

export const SECOES: Secao[] = [
  { id: 'inicio', rotulo: 'Capa', descricao: 'Abertura, vista do chalé e destaques da estadia' },
  { id: 'vista', rotulo: 'A vista', descricao: 'A vista da serra, o sol nasce e se põe' },
  { id: 'chale', rotulo: 'O chalé', descricao: 'Jacuzzi, quarto, cozinha, mezanino e cinema' },
  { id: 'experiencias', rotulo: 'Experiências', descricao: 'Jacuzzi, cinema, lareira e café da manhã' },
  { id: 'noite', rotulo: 'A noite', descricao: 'Lareira acesa, fogo de chão e vídeo' },
  { id: 'manha', rotulo: 'A manhã', descricao: 'Café da manhã em cesta, balanço e rede' },
  { id: 'historia', rotulo: 'A história', descricao: 'Suendder e Eliete, o encontro no Caminho da Fé' },
  { id: 'duvidas', rotulo: 'Dúvidas', descricao: 'Café incluso, horários, acesso e internet' },
  { id: 'datas', rotulo: 'Consultar datas', descricao: 'Chegada, saída, pessoas e WhatsApp dos anfitriões' },
  { id: 'proposta', rotulo: 'O site completo', descricao: 'O que entra no site e como contratar' },
]

export function semAcento(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function buscarSecoes(consulta: string): Secao[] {
  const termo = semAcento(consulta)
  if (!termo) return SECOES
  const palavras = termo.split(/\s+/).filter(Boolean)
  return SECOES.filter((secao) => {
    const alvo = semAcento(`${secao.rotulo} ${secao.descricao}`)
    return palavras.every((palavra) => alvo.includes(palavra))
  })
}
