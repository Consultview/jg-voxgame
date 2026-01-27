import { Link } from 'react-router-dom'


export default function Header() {
return (
<header className="header">
<h1>JGvoxgame</h1>
<nav>
<Link to="/">Home</Link>
<Link to="/vouchers">Vouchers</Link>
<Link to="/sobre">Sobre</Link>
</nav>
</header>
)
}
