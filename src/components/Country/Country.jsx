import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    const [visited, setVisited] = useState(false);
    // console.log(country.area.area)
    // console.log(handleVisitedCountries)

    const handleVisited = () => {
        // basic system
        //    if(visited){
        //     setVisited(false)
        //    }
        //    else{
        //     setVisited(true)
        //    }

        // second system
        // setVisited(visited ? false : true)
        //advanced
        setVisited(!visited)
        handleVisitedCountries(country);

    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <h3>Population: {country.population.population}</h3>
            <p>Area: {country.area.area > 300000 ? 'Big country' : 'small country'}</p>
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={() => { handleVisitedFlag(country?.flags?.flags?.png) }}>Add Visited Flag</button>
        </div>
    );
};

export default Country;