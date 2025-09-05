import React from 'react'

export default function SelectMenu({setRegion}) {
  const regions = ['Asia', 'Africa', 'Americas', 'Europe', 'Oceania' ]
  return (
    <select className="w-48 px-4 py-2 shadow-md rounded-lg border border-gray-400 focus:outline-none  card" onChange={(e)=>{
      setRegion(e.target.value)
    }}>
      <option hidden>Filter by Region</option>
      {regions.map((r)=>{
        return <option key={r} value={r}>{r}</option>
      })}
    </select>
  )
}
