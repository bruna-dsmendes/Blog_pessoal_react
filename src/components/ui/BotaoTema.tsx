import { Moon, Sun } from '@phosphor-icons/react'
import { useTema } from '../../hooks/useTema'

function BotaoTema() {

  const { tema, alternar } = useTema()
  const escuro = tema === 'escuro'

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
      className="flex items-center justify-center transition-colors rounded-lg w-9 h-9 text-slate-600 hover:bg-sky-200 dark:text-slate-300 dark:hover:bg-slate-700"
    >
      {escuro ? <Sun size={20} weight="bold" /> : <Moon size={20} weight="bold" />}
    </button>
  )
}

export default BotaoTema
