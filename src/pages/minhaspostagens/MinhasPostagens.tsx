import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiseLoader } from 'react-spinners'
import {
  ArrowCounterClockwise,
  Archive,
  CalendarBlank,
  CalendarX,
  Eye,
  PaperPlaneTilt,
  PencilSimple,
  Trash,
} from '@phosphor-icons/react'
import BotaoAcao from '../../components/ui/BotaoAcao'
import type { PostagemResumo, StatusPostagem } from '../../models/Postagem'
import {
  agendar,
  arquivar,
  cancelarAgendamento,
  excluir,
  minhas,
  publicar,
  voltarParaRascunho,
} from '../../services/postagemService'
import { mensagemDeErro } from '../../services/api'
import { ToastAlerta } from '../../utils/ToastAlerta'

const FILTROS: { rotulo: string; valor?: StatusPostagem }[] = [
  { rotulo: 'Todas' },
  { rotulo: 'Rascunhos', valor: 'RASCUNHO' },
  { rotulo: 'Publicadas', valor: 'PUBLICADO' },
  { rotulo: 'Arquivadas', valor: 'ARQUIVADO' },
]

const CORES_STATUS: Record<StatusPostagem, string> = {
  RASCUNHO: 'bg-amber-100 text-amber-800',
  PUBLICADO: 'bg-emerald-100 text-emerald-800',
  ARQUIVADO: 'bg-slate-200 text-slate-600',
}

function formatar(data: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
    .format(new Date(data))
}

/** O input datetime-local exige o formato AAAA-MM-DDTHH:mm, sem fuso. */
function paraInput(data: Date) {
  const ajustada = new Date(data.getTime() - data.getTimezoneOffset() * 60000)
  return ajustada.toISOString().slice(0, 16)
}

function MinhasPostagens() {

  const [postagens, setPostagens] = useState<PostagemResumo[]>([])
  const [filtro, setFiltro] = useState<StatusPostagem | undefined>()
  const [isLoading, setIsLoading] = useState(true)

  const [agendando, setAgendando] = useState<number | null>(null)
  const [quando, setQuando] = useState('')

  const carregar = useCallback(async () => {
    setIsLoading(true)

    try {
      setPostagens((await minhas(filtro)).conteudo)
    } catch (erro) {
      ToastAlerta(mensagemDeErro(erro, 'Não foi possível carregar suas postagens'), 'erro')
    } finally {
      setIsLoading(false)
    }
  }, [filtro])

  useEffect(() => { carregar() }, [carregar])

  async function executar(acao: () => Promise<unknown>, mensagem: string) {
    try {
      await acao()
      ToastAlerta(mensagem, 'sucesso')
      carregar()
    } catch (erro) {
      ToastAlerta(mensagemDeErro(erro), 'erro')
    }
  }

  function abrirAgendamento(id: number) {
    const daquiUmaHora = new Date(Date.now() + 60 * 60 * 1000)
    setQuando(paraInput(daquiUmaHora))
    setAgendando(id)
  }

  async function confirmarAgendamento() {
    if (agendando === null) return

    await executar(() => agendar(agendando, quando), 'Publicação agendada')
    setAgendando(null)
  }

  return (
    <div className="container px-4 mx-auto my-8 sm:px-6 md:my-10">

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-black text-slate-800">Minhas postagens</h1>

        <Link
          to="/postagens/nova"
          className="px-5 py-2 font-bold text-white transition-colors rounded bg-sky-500 hover:bg-sky-600"
        >
          Nova postagem
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTROS.map(({ rotulo, valor }) => (
          <button
            key={rotulo}
            onClick={() => setFiltro(valor)}
            className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors ${
              filtro === valor ? 'bg-sky-500 text-white' : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
            }`}
          >
            {rotulo}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex justify-center my-16">
          <RiseLoader color="#5ea2df" size={24} />
        </div>
      ) : postagens.length === 0 ? (
        <p className="my-16 text-center text-slate-500">Nada por aqui ainda.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {postagens.map((postagem) => (
            <li
              key={postagem.id}
              className="flex flex-col gap-4 p-5 bg-white border rounded-xl border-sky-100"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-2 py-0.5 text-xs font-bold uppercase rounded-full ${CORES_STATUS[postagem.status]}`}>
                      {postagem.status}
                    </span>

                    {postagem.publicarEm && (
                      <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-bold rounded-full bg-sky-100 text-sky-800">
                        <CalendarBlank size={12} weight="bold" />
                        {formatar(postagem.publicarEm)}
                      </span>
                    )}

                    <span className="text-xs text-slate-400">{postagem.tempoLeitura} min</span>
                  </div>

                  <h2 className="mt-2 font-bold text-slate-800">{postagem.titulo}</h2>
                  <p className="text-xs text-slate-400">/{postagem.slug}</p>
                </div>

                <div className="flex flex-wrap items-center gap-1">
                  <BotaoAcao rotulo="Ver" icone={Eye} para={`/artigo/${postagem.slug}`} />
                  <BotaoAcao rotulo="Editar" icone={PencilSimple} para={`/postagens/${postagem.id}/editar`} />

                  {postagem.status !== 'PUBLICADO' && (
                    <BotaoAcao
                      rotulo="Publicar agora"
                      icone={PaperPlaneTilt}
                      tom="destaque"
                      aoClicar={() => executar(() => publicar(postagem.id), 'Postagem publicada')}
                    />
                  )}

                  {postagem.status === 'RASCUNHO' && !postagem.publicarEm && (
                    <BotaoAcao
                      rotulo="Agendar"
                      icone={CalendarBlank}
                      aoClicar={() => abrirAgendamento(postagem.id)}
                    />
                  )}

                  {postagem.publicarEm && (
                    <BotaoAcao
                      rotulo="Cancelar agendamento"
                      icone={CalendarX}
                      aoClicar={() => executar(
                        () => cancelarAgendamento(postagem.id), 'Agendamento cancelado')}
                    />
                  )}

                  {postagem.status === 'PUBLICADO' && (
                    <BotaoAcao
                      rotulo="Arquivar"
                      icone={Archive}
                      aoClicar={() => executar(() => arquivar(postagem.id), 'Postagem arquivada')}
                    />
                  )}

                  {postagem.status === 'ARQUIVADO' && (
                    <BotaoAcao
                      rotulo="Voltar para rascunho"
                      icone={ArrowCounterClockwise}
                      aoClicar={() => executar(
                        () => voltarParaRascunho(postagem.id), 'Voltou para rascunho')}
                    />
                  )}

                  <BotaoAcao
                    rotulo="Excluir"
                    icone={Trash}
                    tom="perigo"
                    aoClicar={() => {
                      if (confirm(`Apagar "${postagem.titulo}"? Isso não tem volta.`)) {
                        executar(() => excluir(postagem.id), 'Postagem apagada')
                      }
                    }}
                  />
                </div>
              </div>

              {agendando === postagem.id && (
                <div className="flex flex-wrap items-end gap-3 p-4 border rounded-lg border-sky-100 bg-sky-50">
                  <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                    Publicar em
                    <input
                      type="datetime-local"
                      className="p-2 bg-white border-2 rounded outline-none border-sky-200 focus:border-sky-400"
                      value={quando}
                      min={paraInput(new Date())}
                      onChange={(e) => setQuando(e.target.value)}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={confirmarAgendamento}
                    className="px-4 py-2 text-sm font-bold text-white rounded bg-sky-500 hover:bg-sky-600"
                  >
                    Agendar
                  </button>

                  <button
                    type="button"
                    onClick={() => setAgendando(null)}
                    className="px-4 py-2 text-sm font-semibold rounded text-slate-600 hover:bg-slate-100"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MinhasPostagens
