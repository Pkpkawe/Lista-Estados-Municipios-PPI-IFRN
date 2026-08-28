function CityItem({ name }) {
  return (
    <li className="flex items-center gap-2 text-gray-700">
      <span className="text-green-400 font-bold">•</span>
      <span>{name}</span>
    </li>
  );
}

export default CityItem;