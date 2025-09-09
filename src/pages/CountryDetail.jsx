import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import CountryDetailShimmer from "./../components/CountryDetailShimmer";

export default function CountryDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [countryData, setCountryData] = useState(null);
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(true);

  async function setCountryState(data) {
    setCountryData({
      name: data.name,
      nativeName: data.nativeName,
      population: data.population,
      region: data.region,
      subregion: data.subregion,
      capital: data.capital,
      flag: data.flags.svg,
      languages: data.languages?.map((lang) => lang.name).join(", "),
      currencies: data.currencies?.map((curr) => curr.name).join(", "),
      area: data.area,
      borders: [],
    });

    if (data.borders && data.borders.length > 0) {
      const res = await fetch(`/api/borders/${name}`);
      const borderCountriesList = await res.json();      
      const borderCountriesName = borderCountriesList.map((c) => c.name);

      setCountryData((prev) => ({
        ...prev,
        borders: borderCountriesName,
      }));
    }
    
  }

  useEffect(() => {
    if(state){
      setCountryState(state)
    }
  }, [state]);
  
  useEffect(() => {
    async function fetchData() {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setLoading(true)
      try {
        const response = await fetch(`/api/name/${name}`);
        const [countryList] = await response.json();
        setCountryState(countryList)
        setLoading(false)
      } catch (err) {
        console.log("Error fetching data:", err);
        setIsError(true);
      }
    }

    fetchData();
  }, [name]);

  if (isError) {
    return (
      <div className="text-red-600 text-center mt-10">
        Something went wrong...
      </div>
    );
  }

  return(
    <main className="px-6 py-10 max-w-7xl mx-auto min-h-[83.8vh] ">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-10 flex items-center gap-2 px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 card"
      >
        {/* <i className="fa-solid fa-arrow-left "></i> */}
        &larr; &nbsp; Back
      </button>

      { loading
       ?
       ( <CountryDetailShimmer />)
     : 
      (<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Flag */}
        <img
          src={countryData.flag}
          alt={`${countryData.name} flag`}
          className="w-full max-h-[400px] object-cover rounded-lg shadow-md"
        />

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold mb-6">{countryData.name}</h1>

          <div className="grid sm:grid-cols-2 gap-y-4 gap-x-10 mb-8">
            <p>
              <b>Native Name:</b>{" "}
              <span className="para">{countryData.nativeName}</span>
            </p>
            <p>
              <b>Population:</b>{" "}
              <span className="para" >
                {countryData.population.toLocaleString("en-IN")}
              </span>
            </p>
            <p>
              <b>Region:</b>{" "}
              <span className="para">{countryData.region}</span>
            </p>
            <p>
              <b>Sub Region:</b>{" "}
              <span className="para">{countryData.subregion}</span>
            </p>
            <p>
              <b>Capital:</b>{" "}
              <span className="para">{countryData.capital}</span>
            </p>
            <p>
              <b>Area:</b>{" "}
              <span className="para">
                {countryData.area} km<sup>2</sup>
              </span>
            </p>
            <p>
              <b>Currencies:</b>{" "}
              <span className="para">{countryData.currencies}</span>
            </p>
            <p>
              <b>Languages:</b>{" "}
              <span className="para">{countryData.languages}</span>
            </p>
          </div>

          {/* Borders */}
          {countryData?.borders?.length > 0 && (
            <div className="mt-6">
              <b>Border Countries:</b>
              <div className="flex flex-wrap gap-3 mt-3">
                {countryData.borders.map((b) => (
                  <Link
                    key={b}
                    to={`/${b}`}
                    className="px-4 py-2 rounded-md bg-white shadow hover:shadow-lg transition duration-300 text-sm card"
                  >
                    {b}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
 ) }

      
    </main>
  );
}
