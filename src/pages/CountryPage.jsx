import React, { useEffect, useState } from "react";
import CountryFlagCard from "../components/CountryFlagCard";

const CountryPage = () => {
  const [allCountries, setAllCountries] = useState([]);
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(" https://countries-search-data-prod-812920491762.asia-south1.run.app/countries")
      .then((resp) => {
        resp.json().then((data) => {
          setAllCountries(data);
          setCountries(data);
        });
      })
      .catch((err) => console.error("Error fetching data: ", err));
  }, []);

  useEffect(() => {
    if (search.trim() === "") {
      setCountries(allCountries);
    } else {
      const filtered = allCountries.filter((ele) =>
        ele.common.toLowerCase().startsWith(search.toLowerCase())
      );
      setCountries(filtered);
    }
  }, [search, allCountries]);
  return (
    <div style={{}}>
      
      <header style={{textAlign:"center",padding:"20px"}}>
        <input type="text" placeholder="search for countries" value={search} onChange={e => setSearch(e.target.value)} style={{padding:"5px 10px",width:"60vw"}}/>
      </header>
     
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: "20px",
          width: "100%",
          padding: "20px",
        }}
      >
        {countries.map(({ common, png }, idx) => (
          <CountryFlagCard key={idx} name={common} flag={png} />
        ))}
      </section>
    </div>
  );
};

export default CountryPage;
