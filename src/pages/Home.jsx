import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="grid min-h-[68vh] items-center gap-12 py-12 md:grid-cols-[1.15fr_.85fr]">
      <div>
        <span className="inline-flex rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-bold uppercase tracking-[.18em] text-violet-300">Projeto React Router</span>
        <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl">Explore novas ideias<span className="text-violet-400">.</span></h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">Uma aplicação de página única com navegação fluida, rotas organizadas e páginas que se adaptam a qualquer tela.</p>
        <Link to="/listagem" className="mt-9 inline-flex rounded-xl bg-violet-500 px-6 py-3 font-bold text-white shadow-xl shadow-violet-500/20 transition hover:-translate-y-0.5 hover:bg-violet-400">Explorar conteúdos <span className="ml-2">→</span></Link>
      </div>
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-5 rounded-[2rem] bg-violet-600/20 blur-3xl" />
        <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 p-7 shadow-2xl">
          <div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-300">Visão geral</span><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
          <div className="mt-8 space-y-4">
            {['Navegação sem recarregar','Rotas dinâmicas','Layout compartilhado'].map((label, i) => <div key={label} className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[.04] p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/20 font-black text-violet-300">0{i + 1}</span><span className="font-semibold text-slate-200">{label}</span></div>)}
          </div>
          <p className="mt-7 text-xs font-medium uppercase tracking-widest text-slate-500">React • Router • Tailwind</p>
        </div>
      </div>
    </section>
  )
}