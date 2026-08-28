import StateList from "../organisms/StateList";

function PageTemplate({
    states,
    expandedStates,
    onToggleState,
}) {
    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-green-700">
                        Estados do Brasil
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Clique em um estado para visualizar seus municípios.
                    </p>
                </header>

                <StateList
                    states={states}
                    expandedStates={expandedStates}
                    onToggleState={onToggleState}
                />
            </div>
        </main>
    );
}

export default PageTemplate;