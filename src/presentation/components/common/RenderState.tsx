import Error from "./Error"
import Loading from "./Loading"

type Props = {
    loading: boolean
    error: string | null
    children: React.ReactNode
}

export default function RenderState({
    loading,
    error,
    children
}: Props) {

    return (

        <div className="relative">

            {error && <Error message={error} />}

            {children}

            {loading && (
                <div className="absolute inset-0 bg-white/70 flex justify-center items-center">
                    <Loading />
                </div>
            )}

        </div>

    )
}