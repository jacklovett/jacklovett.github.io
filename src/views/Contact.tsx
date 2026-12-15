import { Icon, IconLink, RetroComputer } from "../components"

export const Contact = () => (
    <section className="about-container">
        <div className="about-content">
            <RetroComputer animationText="Get in touch!" />
            <h1>Contact</h1>
            <ul className="contact-details">
                <li>
                    <Icon name="envelope" className="icons contacts" />
                    <a href="mailto:jack.l.lovett@gmail.com">
                        jack.l.lovett@gmail.com
                    </a>
                </li>
                <li>
                    <Icon name="phone" className="icons contacts" />
                    +371 28 673 196
                </li>
                <li>
                    <Icon name="map-marker" className="icons contacts" />
                    Riga, Latvia
                </li>
            </ul>
            <div className="social-networks">
                <IconLink
                    icon="github"
                    link="https://github.com/jacklovett"
                    ariaLabel="Jack Lovett on GitHub"
                />
                <IconLink
                    icon="linkedin"
                    link="https://www.linkedin.com/in/jack-lovett"
                    ariaLabel="Jack Lovett on LinkedIn"
                />
            </div>
        </div>
    </section>
)
