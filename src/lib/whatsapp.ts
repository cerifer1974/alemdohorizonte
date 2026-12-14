export type Consulta = {
  chegada: string
  saida: string
  pessoas: string
}

export type ErrosConsulta = {
  chegada?: string
  saida?: string
}

export function hojeISO(data: Date = new Date()): string {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

export function formatarDataBR(iso: string): string {
  const [ano, mes, dia] = iso.split('-')
  if (!ano || !mes || !dia) return ''
  return `${dia.padStart(2, '0')}/${mes.padStart(2, '0')}/${ano}`
}

export function validarConsulta(consulta: Consulta, hoje: string = hojeISO()): ErrosConsulta {
  const erros: ErrosConsulta = {}
  if (consulta.chegada && consulta.chegada < hoje) {
    erros.chegada = 'Escolha uma data a partir de hoje.'
  }
  if (consulta.saida) {
    if (consulta.chegada && consulta.saida <= consulta.chegada) {
      erros.saida = 'A saída precisa ser depois da chegada.'
    } else if (!consulta.chegada && consulta.saida < hoje) {
      erros.saida = 'Escolha uma data a partir de hoje.'
    }
  }
  return erros
}

const ABERTURA = 'Olá! Quero consultar datas no Chalé Além do Horizonte.'

export function mensagemConsulta(consulta: Consulta): string {
  const partes: string[] = [ABERTURA]
  if (consulta.chegada) partes.push(`Chegada: ${formatarDataBR(consulta.chegada)}.`)
  if (consulta.saida) partes.push(`Saída: ${formatarDataBR(consulta.saida)}.`)
  if (consulta.pessoas) partes.push(`Pessoas: ${consulta.pessoas}.`)
  return partes.join(' ')
}

export const MENSAGEM_PROPOSTA =
  'Olá! Vi a prévia do site do Chalé Além do Horizonte e quero conversar sobre o site completo.'

export function linkWhatsApp(numero: string, mensagem: string): string {
  const digitos = numero.replace(/\D/g, '')
  const texto = encodeURIComponent(mensagem)
  return digitos ? `https://wa.me/${digitos}?text=${texto}` : `https://wa.me/?text=${texto}`
}
