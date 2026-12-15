import { useEffect } from "react"

import { useNavigate, useLocation } from "react-router-dom"

import NavigationItem from "./NavigationItem"

const navigationGroup = [
    { path: "/", name: "About" },
    { path: "/projects", name: "Projects" },
    { path: "/contact", name: "Contact" },
]

export const Navigation = () => {
    const navigate = useNavigate()
    const { search } = useLocation()

    // If the `from404` query parameter is present, navigate to the custom 404 page
    useEffect(() => {
        if (new URLSearchParams(search).get("from404")) {
            navigate("/404", { replace: true })
        }
    }, [search, navigate])

    return (
        <nav className="center">
            <ul className="nav-list center">
                {navigationGroup.map((navItem) => {
                    const { name, path } = navItem
                    return <NavigationItem key={name} path={path} name={name} />
                })}
            </ul>
        </nav>
    )
}
