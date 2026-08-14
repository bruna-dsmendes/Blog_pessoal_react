import { useState, type FormEvent } from 'react'
import { MagnifyingGlass, X } from '@phosphor-icons/react'

interface BuscaPostagensProps {
  aoBuscar: (termo: string) => void
  termoAtual: string
}

function BuscaPostagens({ aoBuscar, termoAtual }: BuscaPostagensProps) {

  const [termo, setTermo] = useState(termoAtual)

  function enviar(e: FormEvent) {
    e.preventDefault()
    aoBuscar(termo.trim())
  }

  function limpar() {
    setTermo('')
    aoBuscar('')
  }

  return (
    <form onSubmit={enviar} className="relative">
      <MagnifyingGlass
        size={18}
        weight="bold"
        className="absolute -translate-y-1/2 left-3 top-1/2 text-slate-400 dark:text-slate-500"
      />

      <input
        type="search"
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        placeholder="Buscar artigos"
        aria-label="Buscar artigos"
        className="w-full py-2.5 pl-10 pr-10 text-sm transition-colors bg-white border-2 rounded-lg outline-none border-sky-100 focus:border-sky-400 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:border-sky-600"
      />

      {termoAtual && (
        <button
          type="button"
          onClick={limpar}
          aria-label="Limpar busca"
          className="absolute -translate-y-1/2 right-3 top-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        >
          <X size={16} weight="bold" />
        </button>
      )}
    </form>
  )
}

export default BuscaPostagens
