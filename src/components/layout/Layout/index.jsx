import { Outlet } from "react-router-dom"
import { NavBar } from '../NavBar'
import { Footer } from '../Footer'
export const Layout = () => {
  return (
    <>
      <h2>React Router Demo</h2>
      <NavBar />
      <main style={{ padding: '1rem' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}