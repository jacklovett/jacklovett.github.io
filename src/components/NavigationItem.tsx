import { NavLink } from "react-router-dom"

interface Props {
    path: string
    name: string
}

const NavigationItem = (props: Props) => {
    const { path, name } = props

    return (
        <li className="nav-item">
            <NavLink
                to={path}
                className={({ isActive }) => (isActive ? "selected" : "")}
            >
                {name}
            </NavLink>
        </li>
    )
}

export default NavigationItem
