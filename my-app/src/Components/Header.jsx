// to access data shered to a component we use the concept of function parameter
//functioName({propname, propname2,})
function Header ({title,subtitle}){

    return (
        <>
        <Header classNae="header">
            <h2>{title}</h2>
            <p>{subtitle}</p>
        </Header>
            <p>Header Section</p>
            <p> Welcome to Zuru World</p>
        </>
    )
}

export default Header;