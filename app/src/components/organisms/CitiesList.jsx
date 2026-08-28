import CityItem from "../molecules/CityItem";

function CitiesList({ cities }) {
    if (!cities || cities.length === 0) {
        return (
            <p className="text-gray-500 text-sm py-4">
                Nenhum município encontrado.
            </p>
        );
    }

    return (
        <ul className="mt-4 ml-4 space-y-2">
            {cities.map((city) => (
                <CityItem
                    key={city.id}
                    name={city.nome}
                />
            ))}
        </ul>
    );
}

export default CitiesList;