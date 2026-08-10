import type { ComponentType, ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Base {
  rotulo: string
  icone: ComponentType<{ size?: number; weight?: 'regular' | 'bold' | 'fill' }>
  tom?: 'neutro' | 'destaque' | 'perigo'
}

type BotaoAcaoProps = Base &
  ({ para: string; aoClicar?: never } | { aoClicar: () => void; para?: never })

const TONS = {
  neutro: 'text-slate-500 hover:text-slate-800 hover:bg-slate-100',
  destaque: 'text-sky-600 hover:text-sky-800 hover:bg-sky-100',
  perigo: 'text-slate-500 hover:text-red-600 hover:bg-red-50',
}

function Dica({ children }: { children: ReactNode }) {
  return (
    <span
      role="tooltip"
      className="absolute z-10 px-2 py-1 text-xs font-semibold text-white transition-opacity -translate-x-1/2 rounded opacity-0 pointer-events-none left-1/2 -top-9 bg-slate-800 whitespace-nowrap group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  )
}

/**
 * Botão só de ícone, com o texto aparecendo no hover.
 *
 * O aria-label carrega o mesmo rótulo, então quem usa leitor de tela não
 * depende da dica visual para saber o que o botão faz.
 */
function BotaoAcao({ rotulo, icone: Icone, tom = 'neutro', para, aoClicar }: BotaoAcaoProps) {

  const classe = `group relative flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${TONS[tom]}`

  if (para) {
    return (
      <Link to={para} aria-label={rotulo} className={classe}>
        <Icone size={18} weight="bold" />
        <Dica>{rotulo}</Dica>
      </Link>
    )
  }

  return (
    <button type="button" onClick={aoClicar} aria-label={rotulo} className={classe}>
      <Icone size={18} weight="bold" />
      <Dica>{rotulo}</Dica>
    </button>
  )
}

export default BotaoAcao
