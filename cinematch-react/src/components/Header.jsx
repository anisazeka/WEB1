import logo from '../assets/logo.png'

function Header({activePage}) {
    const links = [
        {name: 'Home', href:'../index.html'},
        {name: 'Catalog', href:'../catalog.html'},
        {name: 'Quiz', href:'./'},
        {name: 'Watchlist', href:'../watchlist.html'},
        {name: 'Submit', href:'../submit.html'}
    ]

    return(
        <header>
            <div className="logo">
                <img src={logo} alt="CineMatch logo" />
                <h1>CineMatch</h1>
            </div>

            <nav>
                <ul>
                    {links.map(link =>(
                        <li key={link.name}>
                            <a href={link.href} className={link.name === activePage ? 'active' : ""}>
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}

export default Header