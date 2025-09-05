
export default function SearchBar({ setQuery }) {
  
  return (
    <div className="flex items-center gap-3 w-full md:w-96 shadow-md rounded-lg px-4 py-2 search" >
      <i className="fa-solid fa-magnifying-glass"></i>
      <input
        onChange={(e) => setQuery(e.target.value.toLowerCase())}
        type="text"
        placeholder="Search for a country..."
        className="w-full bg-transparent focus:outline-none"
      />
    </div>
  )
}
