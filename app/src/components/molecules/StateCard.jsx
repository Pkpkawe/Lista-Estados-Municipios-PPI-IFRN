function StateCard({
    nome,
    sigla,
    regiao,
    expanded,
    onClick,
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-expanded={expanded}
            className={`
        w-full
        text-left
        border
        rounded-xl
        p-4
        transition-all
        cursor-pointer
        hover:scale-105
        ${expanded
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 bg-white hover:border-green-300"
                }
      `}
        >
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        {nome}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Região: {regiao}
                    </p>
                </div>

                <span className="inline-block text-green-700 bg-green-100 border border-green-200 px-2 py-1 rounded-md text-sm font-semibold">
                    {sigla}
                </span>
            </div>
        </button>
    );
}

export default StateCard;