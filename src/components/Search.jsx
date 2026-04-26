const Search = ({ handleSearch }) => {
  return (
    <div className="pa2">
      <input 
        className="pa2 input-reset ba bg-transparent w-100 measure" 
        type="text" 
        placeholder="Search by tags..." 
        onChange={(e) => handleSearch(e.target.value)}
      />
    </div>
  );
};

export default Search;
