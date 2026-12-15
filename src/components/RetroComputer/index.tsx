import { lazy, Suspense } from "react"

import "./RetroComputer.css"

const LazyRetroComputer = lazy(() =>
    import("./RetroComputer").then((module) => ({
        default: module.RetroComputer,
    }))
)

const RetroComputer = ({ animationText }: { animationText: string }) => (
    <Suspense
        fallback={
            <div className="retro-computer-container">
                <div className="skeleton-loader">
                    <div className="skeleton-circle"></div>
                </div>
            </div>
        }
    >
        <LazyRetroComputer animationText={animationText} />
    </Suspense>
)

export default RetroComputer
