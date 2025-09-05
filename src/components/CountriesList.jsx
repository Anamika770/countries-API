import React, { useEffect, useState } from "react";
import CountryCard from "./CountryCard";
import ShimmerCardList from './ShimmerCardList';

export default function CountriesList({ query, region }) {
  const [countries, setCountries] = useState([]);
   const [loading, setLoading] = useState(true);
   console.log(region);
   
  useEffect(() => {
    async function fetchCountries() {
      try {
        const response = await fetch("http://localhost:3000/")
        const data = await response.json()
        setCountries(data.data)
      } 
      catch (err) {
         console.error("Error fetching countries:", err);
      }
      finally{
        setLoading(false)
      }
    }

    fetchCountries()

  }, []);

  if(loading) return (
  <ShimmerCardList /> 
)

  const filteredCountries = countries.filter((country) =>{
    if (region) {
      return country.name.toLowerCase().includes(query) && (country.region === region)
    }
    else{
      return country.name.toLowerCase().includes(query)
    }
  })

        if(filteredCountries.length === 0 ){
          return <div className="text-center pt-8 text-red-500 text-2xl">Country not found...</div>
        }
  
  return (
    
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
         {filteredCountries
        .map((country) => (
          <CountryCard
            key={country.name}
            name={country.name}
            flag={country.flags.svg}
            population={country.population}
            region={country.region}
            capital={country.capital}
            data={country}
          />
        ))}
    </div>
  );
}
