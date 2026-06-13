import TestingPage from "../components/TestingCard"

export default function Testing() {
    const data = [
        { id: 1, name: 'Product 1' },
        { id: 2, name: 'Product 2' },
        { id: 3, name: 'Product 3' },
    ]
    return (
        <>
            {
                data.map((item) => (
                    <TestingPage key={item.id} data={item} />
                ))
            }
        </>
    )
}