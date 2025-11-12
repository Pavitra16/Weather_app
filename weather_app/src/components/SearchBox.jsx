function SearchBox({ city, setCity, onSearch }) {
  return (
    <div className="flex justify-center mb-4">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="p-2 w-2/3 rounded-l-md text-black outline-none"
      />
      <button
        onClick={onSearch}
        className="bg-blue-700 px-4 py-2 rounded-r-md hover:bg-blue-800 transition"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBox;
