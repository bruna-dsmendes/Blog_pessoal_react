import { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { List, X } from '@phosphor-icons/react'
import { AuthContext } from '../../contexts/AuthContext'
import { ToastAlerta } from '../../utils/ToastAlerta'
import BotaoTema from '../ui/BotaoTema'

function Navbar() {

  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { estaAutenticado, handleLogout } = useContext(AuthContext)

  const [aberto, setAberto] = useState(false)

  // Navegar fecha o menu: sem isso ele fica aberto sobre a tela nova.
  useEffect(() => { setAberto(false) }, [pathname])

  // Trava a rolagem do fundo enquanto o menu ocupa a tela.
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [aberto])

  async function sair() {
    await handleLogout()
    ToastAlerta('Você saiu da sua conta', 'info')
    navigate('/')
  }

  const link = 'transition-colors hover:text-[#5ea2df]'

  const itens = (
    <>
      <Link to="/" className={link}>Feed</Link>

      {estaAutenticado ? (
        <>
          <Link to="/minhas-postagens" className={link}>Minhas postagens</Link>
          <Link to="/perfil" className={link}>Perfil</Link>
          <button
            onClick={sair}
            className="font-bold text-left uppercase transition-colors hover:text-red-500"
          >
            Sair
          </button>
        </>
      ) : (
        <Link to="/login" className={link}>Entrar</Link>
      )}
    </>
  )

  return (
    <header className="sticky top-0 z-40 w-full transition-colors border-b-2 bg-sky-100 text-sky-900 border-[#5ea2df] dark:bg-slate-800 dark:text-slate-100 dark:border-sky-700">
      <div className="container flex items-center justify-between gap-4 px-6 py-3 mx-auto">

        <Link to="/" aria-label="Simetria.Dev, ir para o feed">
          <div className="flex items-center gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" className="w-9 h-9 shrink-0 text-[#5ea2df] stroke-[2.5]"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
            </svg>

            <div className="flex flex-col justify-center">
              <span className="text-xl font-black leading-tight tracking-tight sm:text-2xl text-slate-800 dark:text-slate-100">
                Simetria<span className="text-[#5ea2df]">.Dev</span>
              </span>
              <span className="hidden mt-1 font-mono text-xs font-bold leading-none tracking-widest uppercase sm:block text-slate-500 dark:text-slate-400">
                Estudos &amp; Resumos
              </span>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <BotaoTema />

          <nav className="items-center hidden gap-6 text-sm font-semibold tracking-wide uppercase md:flex text-slate-700 dark:text-slate-300">
            {itens}
          </nav>

          <button
            type="button"
            onClick={() => setAberto(!aberto)}
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto}
            className="flex items-center justify-center transition-colors rounded-lg md:hidden w-9 h-9 text-slate-600 hover:bg-sky-200 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            {aberto ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </div>

      {aberto && (
        <nav className="flex flex-col gap-4 px-6 py-5 text-sm font-semibold tracking-wide uppercase border-t md:hidden border-sky-200 text-slate-700 dark:border-slate-700 dark:text-slate-300 animate-surgir">
          {itens}
        </nav>
      )}
    </header>
  )
}

export default Navbar
