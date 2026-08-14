import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import BarraLateral from '../../components/layout/BarraLateral'
import BuscaPostagens from '../../components/postagem/busca/BuscaPostagens'
import ListaPostagens from '../../components/postagem/listapostagens/ListaPostagens'
import type Tag from '../../models/Tag'
import { listar } from '../../services/tagService'
import { daPlataforma, type Estatisticas } from '../../services/estatisticaService'

/*
 * Abaixo disso, número em destaque comunica o contrário do que se quer: chama
 * atenção para o vazio. O bloco só aparece quando a plataforma tem volume.
 */
const ARTIGOS_PARA_MOSTRAR_NUMEROS = 10

function Home() {

  const [parametros, setParametros] = useSearchParams()
  const termo = parametros.get('busca') ?? ''

  const [tags, setTags] = useState<Tag[]>([])
  const [estatisticas, setEstatisticas] = useState<Estatisticas | null>(null)

  useEffect(() => {
    Promise.all([listar(0, 8), daPlataforma()])
      .then(([paginaTags, numeros]) => {
        setTags(paginaTags.conteudo)
        setEstatisticas(numeros)
      })
      .catch(() => { /* a tela funciona vazia; o erro não vale um alerta na home */ })
  }, [])

  /* O termo vive na URL para a busca sobreviver ao recarregamento e ser linkável. */
  function buscar(novoTermo: string) {
    setParametros(novoTermo ? { busca: novoTermo } : {})
  }

  const horas = estatisticas ? Math.round(estatisticas.minutosDeConteudo / 60) : 0

  const mostrarNumeros =
    estatisticas !== null && estatisticas.artigosPublicados >= ARTIGOS_PARA_MOSTRAR_NUMEROS

  return (
    <div className="container flex gap-8 px-4 py-6 mx-auto sm:px-6 md:py-8">

      <BarraLateral />

      <main className="flex-1 min-w-0">

        <div className="mb-6">
          <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100">
            {termo ? `Resultados para "${termo}"` : 'Feed'}
          </h1>

          {!termo && (
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              Conteúdo extenso, transformado em resumo que você entende.
            </p>
          )}
        </div>

        <BuscaPostagens aoBuscar={buscar} termoAtual={termo} />

        {!termo && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 lg:hidden">
            {tags.map((tag) => (
              <Link
                key={tag.id}
                to={`/tag/${tag.slug}`}
                className="px-3 py-1 text-sm font-medium transition-colors bg-white border rounded-full border-sky-100 text-slate-600 hover:border-sky-300 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
              >
                #{tag.slug}
              </Link>
            ))}
          </div>
        )}

        {!termo && mostrarNumeros && (
          <div className="grid grid-cols-2 gap-3 mt-6 md:grid-cols-4">
            {[
              [String(estatisticas.artigosPublicados), 'artigos'],
              [String(estatisticas.autores), 'autores'],
              [String(estatisticas.tags), 'temas'],
              [horas > 0 ? `${horas}h` : `${estatisticas.minutosDeConteudo}min`, 'de leitura'],
            ].map(([valor, rotulo]) => (
              <div
                key={rotulo}
                className="p-4 text-center bg-white border rounded-xl border-sky-100 dark:bg-slate-800 dark:border-slate-700"
              >
                <span className="block text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100">
                  {valor}
                </span>
                <span className="block mt-1 font-mono text-xs font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
                  {rotulo}
                </span>
              </div>
            ))}
          </div>
        )}

        <ListaPostagens termo={termo || undefined} />
      </main>
    </div>
  )
}

export default Home
