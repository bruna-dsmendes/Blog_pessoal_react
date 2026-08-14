import { Link } from 'react-router-dom'
import { Clock } from '@phosphor-icons/react'
import type { PostagemResumo } from '../../../models/Postagem'

const ROTULO_STATUS: Record<string, string> = {
  RASCUNHO: 'Rascunho',
  ARQUIVADO: 'Arquivado',
}

function formatarData(data: string | null) {
  if (!data) return null

  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' })
    .format(new Date(data))
}

function iniciais(nome: string) {
  return nome.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('')
}

/**
 * Card horizontal: capa à direita, texto à esquerda.
 *
 * A grade de três colunas anterior obrigava títulos a caberem em espaço
 * estreito. Em lista, o título respira e a leitura fica mais rápida.
 */
function CardPostagem({ postagem }: { postagem: PostagemResumo }) {

  const data = formatarData(postagem.publicadoEm ?? postagem.atualizadoEm)
  const rotulo = ROTULO_STATUS[postagem.status]

  return (
    <article className="transition-colors bg-white border rounded-xl border-sky-100 hover:border-sky-300 animate-subir dark:bg-slate-800 dark:border-slate-700 dark:hover:border-sky-700">
      <div className="flex flex-col-reverse gap-4 p-4 sm:flex-row sm:gap-5 sm:p-5">

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-3 text-xs text-slate-500 dark:text-slate-400">
            {postagem.autor?.foto ? (
              <img src={postagem.autor.foto} alt="" className="object-cover rounded-full w-7 h-7" />
            ) : (
              <span className="flex items-center justify-center text-xs font-bold text-white rounded-full w-7 h-7 bg-sky-400">
                {iniciais(postagem.autor?.nome ?? '?')}
              </span>
            )}

            {postagem.autor ? (
              <Link
                to={`/autor/${postagem.autor.username}`}
                className="font-semibold text-slate-700 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
              >
                {postagem.autor.nome}
              </Link>
            ) : (
              <span className="font-semibold text-slate-700 dark:text-slate-200">Autor removido</span>
            )}

            {data && <span>· {data}</span>}

            {rotulo && (
              <span className="px-2 py-0.5 text-xs font-bold uppercase rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                {rotulo}
              </span>
            )}
          </div>

          <Link to={`/artigo/${postagem.slug}`} className="block group">
            <h3 className="text-lg font-bold leading-snug transition-colors sm:text-xl text-slate-800 group-hover:text-sky-600 dark:text-slate-100 dark:group-hover:text-sky-400">
              {postagem.titulo}
            </h3>

            {postagem.subtitulo && (
              <p className="mt-1 text-sm text-slate-500 line-clamp-2 dark:text-slate-400">
                {postagem.subtitulo}
              </p>
            )}
          </Link>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            {postagem.tags.map((tag) => (
              <Link
                key={tag.id}
                to={`/tag/${tag.slug}`}
                className="px-2 py-1 text-xs font-medium transition-colors rounded text-slate-500 hover:bg-sky-50 hover:text-sky-700 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-sky-300"
              >
                #{tag.slug}
              </Link>
            ))}

            <span className="flex items-center gap-1 ml-auto text-xs text-slate-400 dark:text-slate-500">
              <Clock size={14} weight="bold" />
              {postagem.tempoLeitura} min
            </span>
          </div>
        </div>

        {postagem.capaUrl && (
          <Link to={`/artigo/${postagem.slug}`} className="shrink-0">
            <img
              src={postagem.capaUrl}
              alt=""
              className="object-cover w-full h-40 rounded-lg sm:w-32 sm:h-24 md:w-40 md:h-28"
            />
          </Link>
        )}
      </div>
    </article>
  )
}

export default CardPostagem
