import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'

function NotFound() {
  return <section className="py-20 text-center"><p className="text-violet-300">Erro 404</p><h1 className="mt-3 text-4xl font-black">Página não encontrada</h1><p className="mt-3 text-slate-400">Confira o endereço e tente novamente.</p></section>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="listagem" element={<Listagem />} />
        <Route path="item/:id" element={<Detalhes />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}