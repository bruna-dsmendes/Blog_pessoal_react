import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { House, Tag as TagIcone, User, PencilSimple } from '@phosphor-icons/react'
import { useContext } from 'react'
import { AuthContext } from '../../contexts/AuthContext'
import type Tag from '../../models/Tag'
import { listar } from '../../services/tagService'

function Item({ para, icone: Icone, children }: {
  para: string
  icone: React.ComponentType<{ size?: number; weight?: 'bold' }>
  children: string
}) {
  const { pathname } = useLocation()
  const ativo = pathname === para

  return (
    <Link
      to={para}
      className={`flex items-center gap-3 px-3 py-2 text-sm font-semibold transition-colors rounded-lg ${
        ativo
          ? 'bg-sky-100 text-sky-800 dark:bg-slate-700 dark:text-sky-300'
          : 'text-slate-600 hover:bg-sky-50 dark:text-slate-300 dark:hover:bg-slate-800'
      }`}
    >
      <Icone size={18} weight="bold" />
      {children}
    </Link>
  )
}

/**
 * Barra lateral do feed, com navegação e as tags existentes.
 *
 * Fica escondida abaixo de lg: em tela estreita ela roubaria a largura do
 * conteúdo, que é o que importa. As tags continuam acessíveis pelos cards.
 */
function BarraLateral() {

  const { estaAutenticado, usuario } = useContext(AuthContext)
  const [tags, setTags] = useState<Tag[]>([])

  useEffect(() => {
    listar(0, 15)
      .then((pagina) => setTags(pagina.conteudo))
      .catch(() => setTags([]))
  }, [])

  return (
    <aside className="sticky hidden w-56 shrink-0 lg:block top-8 h-fit">

      <nav className="flex flex-col gap-1">
        <Item para="/" icone={House}>Feed</Item>

        {estaAutenticado && (
          <>
            <Item para="/postagens/nova" icone={PencilSimple}>Escrever</Item>
            <Item para="/minhas-postagens" icone={TagIcone}>Minhas postagens</Item>
          </>
        )}

        {usuario && (
          <Item para={`/autor/${usuario.username}`} icone={User}>Meu perfil</Item>
        )}
      </nav>

      {tags.length > 0 && (
        <div className="pt-5 mt-5 border-t border-sky-100 dark:border-slate-700">
          <h2 className="px-3 mb-2 font-mono text-xs font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
            Temas
          </h2>

          <div className="flex flex-col">
            {tags.map((tag) => (
              <Link
                key={tag.id}
                to={`/tag/${tag.slug}`}
                className="px-3 py-1.5 text-sm transition-colors rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-sky-300"
              >
                #{tag.slug}
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}

export default BarraLateral
