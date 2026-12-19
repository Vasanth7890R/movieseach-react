import Search from "./search";
import { useState, useEffect } from "react";

function Api()
{
 let [input, setinput] = useState("");
 let [data, setdata] = useState([]);

 function getinput(val) {
    setinput(val);
    if (!val.trim()) setdata([]);
 }

 useEffect(() => {
    if (!input.trim()) return;
    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(input)}`)
    .then(response => response.json())
    .then(data => setdata(data))
    .catch(error => console.log(error));
 }, [input]);

 return (
    <>
    <Search getinput={getinput} />
    {data.map((item) => (
        <div key={item.show.id}>
            {item.show.image && <img src={item.show.image.medium} alt={item.show.name} />}
            <h3>{item.show.name}</h3>
            <p>{item.show.premiered?.slice(0, 4) || "N/A"}</p>
            <button onClick={() => alert(`Booked: ${item.show.name}`)}>Book Now</button>
        </div>
    ))}
    </>
 );
}

export default Api;