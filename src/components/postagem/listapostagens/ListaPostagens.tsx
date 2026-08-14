import { useCallback, useEffect, useState } from 'react'
import { RiseLoader } from 'react-spinners'
import type Pagina from '../../../models/Pagina'
import type { PostagemResumo } from '../../../models/Postagem'
import { buscar, feed, porAutor, porTag } from '../../../services/postagemService'
import { mensagemDeErro } from '../../../services/api'
import { ToastAlerta } from '../../../utils/ToastAlerta'
import CardPostagem from '../cardpostagem/CardPostagem'

interface ListaPostagensProps {
  /** Quando presente, lista só as postagens dessa tag. */
  slugTag?: string
  /** Quando presente, lista só os artigos publicados desse autor. */
  username?: string
  /** Quando presente, lista só o que casa com o termo. */
  termo?: string
}

function ListaPostagens({ slugTag, username, termo }: ListaPostagensProps) {

  const [pagina, setPagina] = useState<Pagina<PostagemResumo> | null>(null)
  const [numero, setNumero] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  const carregar = useCallback(async () => {
    setIsLoading(true)

    try {
      if (termo) {
        setPagina(await buscar(termo, numero))
      } else if (username) {
        setPagina(await porAutor(username, numero))
      } else if (slugTag) {
        setPagina(await porTag(slugTag, numero))
      } else {
        setPagina(await feed(numero))
      }
    } catch (erro) {
      ToastAlerta(mensagemDeErro(erro, 'Não foi possível carregar as postagens'), 'erro')
    } finally {
      setIsLoading(false)
    }
  }, [slugTag, username, termo, numero])

  useEffect(() => { carregar() }, [carregar])

  // Trocar de filtro precisa voltar para a primeira página.
  useEffect(() => { setNumero(0) }, [slugTag, username, termo])

  if (isLoading && !pagina) {
    return (
      <div className="flex justify-center w-full my-16">
        <RiseLoader color="#5ea2df" size={24} />
      </div>
    )
  }

  const postagens = pagina?.conteudo ?? []

  return (
    <section className="my-6 md:my-8">
      {postagens.length === 0 ? (
        <p className="my-16 text-center text-slate-500 dark:text-slate-400">
          {termo
            ? `Nada encontrado para "${termo}".`
            : 'Nenhuma postagem publicada por aqui ainda.'}
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {postagens.map((postagem) => (
            <CardPostagem key={postagem.id} postagem={postagem} />
          ))}
        </div>
      )}

      {pagina && pagina.totalPaginas > 1 && (
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={() => setNumero((n) => n - 1)}
            disabled={pagina.primeira || isLoading}
            className="px-4 py-2 text-sm font-semibold transition-colors rounded text-sky-800 bg-sky-100 hover:bg-sky-200 disabled:opacity-40 dark:bg-slate-700 dark:text-sky-300 dark:hover:bg-slate-600"
          >
            Anterior
          </button>

          <span className="text-sm text-slate-500 dark:text-slate-400">
            Página {pagina.pagina + 1} de {pagina.totalPaginas}
          </span>

          <button
            onClick={() => setNumero((n) => n + 1)}
            disabled={pagina.ultima || isLoading}
            className="px-4 py-2 text-sm font-semibold transition-colors rounded text-sky-800 bg-sky-100 hover:bg-sky-200 disabled:opacity-40 dark:bg-slate-700 dark:text-sky-300 dark:hover:bg-slate-600"
          >
            Próxima
          </button>
        </div>
      )}
    </section>
  )
}

export default ListaPostagens
