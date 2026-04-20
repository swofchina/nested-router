import { NavLink } from 'react-router-dom'
const navLinkStyle = ({ isActive }) => ({
  margin: '0 1rem',
  textDecoration: 'none',
  fontWeight: isActive ? 'bold' : 'normal',
  color: isActive ? 'tomato' : 'black'
});
export const NavBar = () => {
  return (
    <nav>
      <NavLink to='/' style={navLinkStyle}>Home</NavLink>|{""}
      <NavLink to='/about' style={navLinkStyle}>About</NavLink>|{""}
      <NavLink to='/contact' style={navLinkStyle}>Contact</NavLink>|{""}
      <NavLink to='/service' style={navLinkStyle}>Service</NavLink>|{""}
      <NavLink to='/help' style={navLinkStyle}>Help</NavLink>
    </nav>
  )
}