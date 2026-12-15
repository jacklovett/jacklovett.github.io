import { Icon, IconName } from "./Icon"
import { Link } from "./Link"

interface Props {
    icon: IconName
    link: string
    ariaLabel: string
}

export const IconLink = (props: Props) => {
    const { icon, link, ariaLabel } = props
    return (
        <Link path={link} ariaLabel={ariaLabel}>
            <span className="icons">
                <Icon name={icon} />
            </span>
        </Link>
    )
}
