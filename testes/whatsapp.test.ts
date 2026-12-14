import { describe, expect, it } from 'vitest'
import {
  formatarDataBR,
  hojeISO,
  linkWhatsApp,
  mensagemConsulta,
  validarConsulta,
} from '../src/lib/whatsapp'

const HOJE = '2026-12-14'

describe('datas', () => {
  it('mostra a data no formato DD/MM/AAAA sem trocar o dia', () => {
    expect(formatarDataBR('2026-06-20')).toBe('20/06/2026')
    expect(formatarDataBR('2026-01-05')).toBe('05/01/2026')
    expect(formatarDataBR('')).toBe('')
  })

  it('monta o dia de hoje pelos campos locais, não em UTC', () => {
    expect(hojeISO(new Date(2026, 11, 14, 23, 30))).toBe('2026-12-14')
    expect(hojeISO(new Date(2027, 0, 1, 0, 5))).toBe('2027-01-01')
  })
})

describe('mensagem de consulta', () => {
  it('segue o texto combinado com todos os campos', () => {
    expect(mensagemConsulta({ chegada: '2027-01-09', saida: '2027-01-11', pessoas: '2' })).toBe(
      'Olá! Quero consultar datas no Chalé Além do Horizonte. Chegada: 09/01/2027. Saída: 11/01/2027. Pessoas: 2.',
    )
  })

  it('omite os campos vazios', () => {
    expect(mensagemConsulta({ chegada: '2027-01-09', saida: '', pessoas: '' })).toBe(
      'Olá! Quero consultar datas no Chalé Além do Horizonte. Chegada: 09/01/2027.',
    )
    expect(mensagemConsulta({ chegada: '', saida: '', pessoas: '4' })).toBe(
      'Olá! Quero consultar datas no Chalé Além do Horizonte. Pessoas: 4.',
    )
    expect(mensagemConsulta({ chegada: '', saida: '', pessoas: '' })).toBe(
      'Olá! Quero consultar datas no Chalé Além do Horizonte.',
    )
  })
})

describe('validação da consulta', () => {
  it('recusa chegada no passado', () => {
    expect(validarConsulta({ chegada: '2026-12-13', saida: '', pessoas: '2' }, HOJE).chegada).toBe(
      'Escolha uma data a partir de hoje.',
    )
    expect(validarConsulta({ chegada: HOJE, saida: '', pessoas: '2' }, HOJE).chegada).toBeUndefined()
  })

  it('recusa saída no mesmo dia ou antes da chegada', () => {
    expect(validarConsulta({ chegada: '2027-01-09', saida: '2027-01-09', pessoas: '2' }, HOJE).saida).toBe(
      'A saída precisa ser depois da chegada.',
    )
    expect(validarConsulta({ chegada: '2027-01-09', saida: '2027-01-08', pessoas: '2' }, HOJE).saida).toBe(
      'A saída precisa ser depois da chegada.',
    )
    expect(validarConsulta({ chegada: '2027-01-09', saida: '2027-01-10', pessoas: '2' }, HOJE)).toEqual({})
  })

  it('recusa saída no passado quando a chegada ainda está vazia', () => {
    expect(validarConsulta({ chegada: '', saida: '2026-12-01', pessoas: '2' }, HOJE).saida).toBe(
      'Escolha uma data a partir de hoje.',
    )
  })

  it('aceita tudo vazio, sem inventar erro', () => {
    expect(validarConsulta({ chegada: '', saida: '', pessoas: '' }, HOJE)).toEqual({})
  })
})

describe('link do WhatsApp', () => {
  it('usa o número com DDI quando existe', () => {
    const link = linkWhatsApp('+55 (35) 99999-0000', 'Olá! Chegada: 09/01/2027.')
    expect(link.startsWith('https://wa.me/5535999990000?text=')).toBe(true)
    expect(decodeURIComponent(link.split('text=')[1])).toBe('Olá! Chegada: 09/01/2027.')
  })

  it('sem número, abre o WhatsApp com o texto pronto', () => {
    expect(linkWhatsApp('', 'Olá!')).toBe('https://wa.me/?text=Ol%C3%A1!')
  })
})
