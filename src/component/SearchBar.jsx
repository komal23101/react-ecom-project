function SearchBar({setSearch})
{
 return(
    <div className="my-2">
    <input type="text" placeholder="Search Product" className="form-control" onChange={(e)=>{setSearch(e.target.value)}}/>
    </div>
 )
}
export default SearchBar;