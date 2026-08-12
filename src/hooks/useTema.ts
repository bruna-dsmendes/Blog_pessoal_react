import { useCallback, useEffect, useState } from 'react'

export type Tema = 'claro' | 'escuro'

const CHAVE = 'tema'

/**
 * Preferência de tema, guardada em localStorage.
 *
 * Guardar isso ali é seguro: é preferência visual, não credencial. O token de
 * sessão continua fora do alcance do JavaScript, num cookie httpOnly.
 */
export function useTema() {

  const [tema, setTema] = useState<Tema>(() => {
    const salvo = localStorage.getItem(CHAVE)

    if (salvo === 'claro' || salvo === 'escuro') {
      return salvo
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'escuro')
    localStorage.setItem(CHAVE, tema)
  }, [tema])

  const alternar = useCallback(() => {
    setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro'))
  }, [])

  return { tema, alternar }
}
