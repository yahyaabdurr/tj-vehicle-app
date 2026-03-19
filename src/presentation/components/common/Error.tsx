type Props = {
    message?: string
}

export default function Error({ message }: Props) {

    return (
        <div className="bg-red-100 text-red-700 p-4 rounded">

            {message ?? "Something went wrong"}

        </div>
    )
}