import { Link, useParams } from 'react-router-dom'
import BarraLateral from '../../components/layout/BarraLateral'
import ListaPostagens from '../../components/postagem/listapostagens/ListaPostagens'

function PorTag() {

  const { slug } = useParams<{ slug: string }>()

  return (
    <div className="container flex gap-8 px-4 py-6 mx-auto sm:px-6 md:py-8">

      <BarraLateral />

      <main className="flex-1 min-w-0">
        <Link to="/" className="text-sm font-semibold text-sky-600 hover:underline dark:text-sky-400">
          ← Voltar ao feed
        </Link>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100">
          #{slug}
        </h1>

        <ListaPostagens slugTag={slug} />
      </main>
    </div>
  )
}

export default PorTag
