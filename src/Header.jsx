function Header(props) {
    const navigations = ['Home', 'About', 'Product', 'Contact']
    return (
        <>
            <nav className="flex min-w-full bg-blue-600 py-5">
                <h1 className="pl-5 font-bold text-2xl text-white">Juduls</h1>
                <ul className="flex mt-1 ml-240 gap-5 font-bold text-white">
                    {navigations.map((navigation) => (
                        <li><a href="" key={navigation}>{navigation}</a></li>
                    ))}
                </ul>
            </nav>

            <h1 className="mt-50 text-6xl font-bold text-center">Welcome to {props.page}</h1>
        </>
    )
}

export default Header