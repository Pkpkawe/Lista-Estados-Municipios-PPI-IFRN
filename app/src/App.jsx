import './App.css'

import { useEffect, useState } from "react";

import PageTemplate from "./components/templates/PageTemplate";

const STATES_API =
  "https://servicodados.ibge.gov.br/api/v1/localidades/estados";

function App() {
  const [states, setStates] = useState([]);
  const [expandedStates, setExpandedStates] = useState([]);
  const [error, setError] = useState(false);

  const fetchStates = async () => {
    const response = await fetch(STATES_API);

    if (!response.ok) {
      throw new Error("Erro ao buscar estados");
    }

    const data = await response.json();

    return data;
  };

  useEffect(() => {
    const loadStates = async () => {
      try {
        const states = await fetchStates();

        setStates(states);
      } catch {
        setError(true);
      }
    };

    loadStates();
  }, []);

  const handleRefresh = async () => {
    try {
      setError(false);

      const states = await fetchStates();

      setStates(states);
    } catch {
      setError(true);
    }
  };

  const toggleState = async (stateId) => {
    const isExpanded = expandedStates.includes(stateId);

    if (isExpanded) {
      setExpandedStates((previous) =>
        previous.filter((id) => id !== stateId)
      );

      return;
    }

    const state = states.find((item) => item.id === stateId);

    if (!state.municipios) {
      try {
        const response = await fetch(
          `${STATES_API}/${stateId}/municipios`
        );

        if (!response.ok) {
          throw new Error("Erro ao buscar municípios");
        }

        const municipalities = await response.json();

        setStates((previousStates) =>
          previousStates.map((item) =>
            item.id === stateId
              ? {
                ...item,
                municipios: municipalities,
              }
              : item
          )
        );
      } catch {
        setError(true);
        return;
      }
    }

    setExpandedStates((previous) => [
      ...previous,
      stateId,
    ]);
  };

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 p-8">
        <div className="rounded-2xl bg-white p-8 text-center shadow-md">
          <h1 className="mb-3 text-2xl font-bold text-red-600">
            Ocorreu um erro
          </h1>

          <p className="mb-6 text-gray-600">
            Não foi possível carregar os estados ou municípios.
          </p>

          <button
            onClick={handleRefresh}
            className="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white transition cursor-pointer hover:scale-105 hover:bg-green-700"
          >
            Tentar novamente
          </button>
        </div>
      </main>
    );
  }

  return (
    <PageTemplate
      states={states}
      expandedStates={expandedStates}
      onToggleState={toggleState}
    />
  );
}

export default App;