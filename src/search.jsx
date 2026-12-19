function Search(props)
{
    return (
        <>
        <div className="vasanth">
        <input type="text" id="java" />
        
        <button onClick={() => props.getinput(document.getElementById("java").value)}>Search</button>
        </div>
        </>
    );
}

export default Search;