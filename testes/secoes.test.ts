import { describe, expect, it } from 'vitest'
import { buscarSecoes, semAcento, SECOES } from '../src/lib/secoes'

describe('busca de seções', () => {
  it('lista todas as seções com a busca vazia', () => {
    expect(buscarSecoes('')).toHaveLength(SECOES.length)
    expect(buscarSecoes('   ')).toHaveLength(SECOES.length)
  })

  it('acha sem acento e sem diferenciar maiúsculas', () => {
    expect(buscarSecoes('chale').map((s) => s.id)).toContain('chale')
    expect(buscarSecoes('CHALÉ').map((s) => s.id)).toContain('chale')
    expect(buscarSecoes('duvidas').map((s) => s.id)).toEqual(['duvidas'])
    expect(buscarSecoes('história').map((s) => s.id)).toEqual(['historia'])
  })

  it('procura também na descrição', () => {
    expect(buscarSecoes('cafe').map((s) => s.id)).toContain('manha')
    expect(buscarSecoes('whatsapp').map((s) => s.id)).toEqual(['datas'])
    expect(buscarSecoes('cinema').map((s) => s.id)).toContain('chale')
  })

  it('exige todas as palavras digitadas', () => {
    expect(buscarSecoes('fogo chao').map((s) => s.id)).toEqual(['noite'])
    expect(buscarSecoes('fogo datadas')).toEqual([])
  })

  it('devolve vazio quando não encontra, sem quebrar', () => {
    expect(buscarSecoes('jaca')).toEqual([])
  })

  it('normaliza o texto para comparar', () => {
    expect(semAcento('  A História ')).toBe('a historia')
  })
})
