import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Início', end: true },
  { to: '/listagem', label: 'Listagem' },
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Navegação principal">
          <NavLink to="/" end className="text-lg font-black tracking-tight text-white">
            explore<span className="text-violet-400">.</span>
          </NavLink>
          <div className="flex items-center gap-2 sm:gap-3">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}
                className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/20' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8">
        <Outlet />
      </main>
      <footer className="border-t border-white/10 px-5 py-7 text-center text-sm text-slate-500">
        Feito com React Router e Tailwind CSS.
      </footer>
    </div>
  )
}