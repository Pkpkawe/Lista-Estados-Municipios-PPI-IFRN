import StateCard from "../molecules/StateCard";
import CitiesList from "./CitiesList";

function StateList({
    states,
    expandedStates,
    onToggleState,
}) {
    return (
        <div className="space-y-4">
            {states.map((state) => {
                const isExpanded = expandedStates.includes(state.id);

                return (
                    <div key={state.id}>
                        <StateCard
                            nome={state.nome}
                            sigla={state.sigla}
                            regiao={state.regiao.nome}
                            expanded={isExpanded}
                            onClick={() => onToggleState(state.id)}
                        />

                        {isExpanded && (
                            <div className="border border-t-0 border-gray-200 rounded-b-xl px-4 pb-4">
                                <CitiesList cities={state.municipios} />
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default StateList;