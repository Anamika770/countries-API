import CountriesList from "../components/CountriesList";
import SearchBar from "../components/SearchBar";
import SelectMenu from "../components/SelectMenu";
import { useState } from "react";

const HomePage = () => {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");

  return (
    <main className="max-w-7xl mx-auto p-6">
      {/* Search + Filter Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <SearchBar setQuery={setQuery} />
        <SelectMenu setRegion={setRegion} />
      </div>

      {/* Countries Grid */}
      <CountriesList query={query} region={region}/>
    </main>
  );
};

export default HomePage;
