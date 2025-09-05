import { Link } from "react-router";

export default function CountryCard({
  name,
  flag,
  population,
  region,
  capital,
  data
}) {
  return (
    <Link
      to={`/${name}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 card"
      state={data}
    >
      {/* Flag */}
      <img
        src={flag}
        alt={`${name} Flag`}
        className="w-full h-40 object-cover"
      />

      {/* Country Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-3">{name}</h3>
        <p className="text-sm mb-1" styles={{ color: "var(--card-text)" }}>
          <b>Population: </b>
          {population.toLocaleString("en-IN")}
        </p>
        <p className="text-sm mb-1" styles={{ color: "var(--card-text)" }}>
          <b>Region: </b>
          {region}
        </p>
        <p className="text-sm" styles={{ color: "var(--card-text)" }}>
          <b>Capital: </b>
          {capital}
        </p>
      </div>
    </Link>
  );
}
