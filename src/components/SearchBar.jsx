export default function SearchBar({ value, onChange }) {
    return (
        <input
            type="text"
            placeholder="Buscar moeda..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-40 sm:w-64 px-3 py-2 rounded-lg text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 bg-gray-100 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-purple-800"
        />
    );
}