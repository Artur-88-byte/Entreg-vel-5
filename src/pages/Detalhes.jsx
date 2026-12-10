import { Link, useParams } from 'react-router-dom'

const items = {
  1: { title: 'Design de interfaces', category: 'Design', description: 'O design de interfaces organiza elementos visuais e interações para que as pessoas consigam utilizar produtos digitais com facilidade. Uma boa interface considera hierarquia visual, consistência, acessibilidade e feedback.' },
  2: { title: 'React na prática', category: 'Desenvolvimento', description: 'React permite construir interfaces a partir de componentes reutilizáveis. Com estado, props e composição, é possível dividir a aplicação em partes menores e mais fáceis de manter.' },
  3: { title: 'O poder das SPAs', category: 'Tecnologia', description: 'Uma Single Page Application atualiza o conteúdo da interface sem solicitar um novo documento HTML a cada navegação. Isso torna a experiência mais fluida e permite compartilhar elementos de layout.' },
}

export default function Detalhes() {
  const { id } = useParams()
  const item = items[id]

  if (!item) return <section className="py-16"><p className="text-violet-300">Item não encontrado</p><h1 className="mt-3 text-3xl font-black">Não encontramos esse conteúdo.</h1><p className="mt-3 text-slate-400">O ID recebido pela URL foi: {id}</p><Link to="/listagem" className="mt-7 inline-block font-bold text-violet-300 hover:text-white">← Voltar para listagem</Link></section>

  return (
    <article className="mx-auto max-w-3xl py-10">
      <Link to="/listagem" className="text-sm font-semibold text-violet-300 hover:text-white">← Voltar para listagem</Link>
      <div className="mt-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/15 to-slate-900 p-7 sm:p-12">
        <span className="rounded-full bg-violet-400/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-violet-300">{item.category}</span>
        <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">{item.title}</h1>
        <p className="mt-7 text-lg leading-8 text-slate-300">{item.description}</p>
        <div className="mt-10 border-t border-white/10 pt-6"><p className="text-xs font-bold uppercase tracking-widest text-slate-500">Parâmetro capturado com useParams</p><p className="mt-2 text-2xl font-black text-violet-300">ID: {id}</p><p className="mt-1 text-sm text-slate-500">Rota acessada: /item/{id}</p></div>
      </div>
    </article>
  )
}