import type Tag from './Tag'

export type StatusPostagem = 'RASCUNHO' | 'PUBLICADO' | 'ARQUIVADO'

export interface Autor {
  id: number
  nome: string
  username: string
  foto: string | null
}

export default interface Postagem {
  id: number
  titulo: string
  subtitulo: string | null
  conteudo: string
  slug: string
  capaUrl: string | null
  status: StatusPostagem
  tempoLeitura: number
  criadoEm: string
  atualizadoEm: string | null
  publicadoEm: string | null
  autor: Autor | null
  tags: Tag[]
  reacoes: number
  reagi: boolean
}

export interface Reacao {
  total: number
  reagi: boolean
}

/** Sem o markdown: 50 mil caracteres por item inviabilizam a listagem. */
export interface PostagemResumo {
  id: number
  titulo: string
  subtitulo: string | null
  slug: string
  capaUrl: string | null
  status: StatusPostagem
  tempoLeitura: number
  publicadoEm: string | null
  publicarEm: string | null
  atualizadoEm: string | null
  autor: Autor | null
  tags: Tag[]
}

export interface PostagemRequest {
  titulo: string
  subtitulo?: string | null
  conteudo: string
  capaUrl?: string | null
  tags: string[]
}
