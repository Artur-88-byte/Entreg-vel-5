import { Link } from 'react-router-dom'

const items = [
  { id: 1, category: 'Design', title: 'Design de interfaces', description: 'Princípios para criar experiências digitais claras e intuitivas.', color: 'from-violet-500/30' },
  { id: 2, category: 'Desenvolvimento', title: 'React na prática', description: 'Componentes, estados e organização de aplicações modernas.', color: 'from-cyan-500/30' },
  { id: 3, category: 'Tecnologia', title: 'O poder das SPAs', description: 'Entenda como aplicações de página única funcionam.', color: 'from-emerald-500/30' },
]

export default function Listagem() {
  return (
    <section className="py-8">
      <div className="mb-10"><p className="text-sm font-bold uppercase tracking-[.2em] text-violet-300">Biblioteca</p><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Conteúdos em destaque</h1><p className="mt-4 max-w-2xl text-slate-400">Selecione um conteúdo para abrir sua página de detalhes. Cada cartão leva a uma rota dinâmica.</p></div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map(item => <article key={item.id} className={`group rounded-3xl border border-white/10 bg-gradient-to-br ${item.color} to-slate-900 p-6 transition hover:-translate-y-1 hover:border-violet-400/40`}>
          <span className="text-xs font-bold uppercase tracking-widest text-violet-300">{item.category}</span>
          <h2 className="mt-8 text-2xl font-bold">{item.title}</h2>
          <p className="mt-3 min-h-16 leading-7 text-slate-400">{item.description}</p>
          <Link to={`/item/${item.id}`} className="mt-6 inline-flex items-center font-bold text-violet-300 transition group-hover:text-white">Ver detalhes <span className="ml-2">→</span></Link>
        </article>)}
      </div>
    </section>
  )
}