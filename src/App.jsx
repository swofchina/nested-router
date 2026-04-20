import { Routes, Route } from 'react-router-dom'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Contact } from './pages/Contact'
import { Service } from './pages/Service'
import { NotFound } from './pages/NotFound'
import { Layout } from './components/layout/Layout'


export const App = () => (
  <>
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/service' element={<Service />} />
        <Route path='*' element={<NotFound />} />
      </Route>
    </Routes>
  </>
)