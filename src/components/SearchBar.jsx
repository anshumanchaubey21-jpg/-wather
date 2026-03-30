import React, { useRef } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

const SearchBar = ({ setcity }) => {
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault(); // 

    const city = inputRef.current.value.trim();

    if (!city) return;

    setcity(city); // 
    inputRef.current.value = ""; 
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex justify-content-center gap-2 mb-4">
      
      <input
        type="text"
        className="form-control w-50"
        placeholder="Search city..."
        ref={inputRef}
      />

      <button type="submit" className="btn btn-primary">
        <FaSearch />
      </button>

      <button type="button" className="btn btn-success">
        <FaMapMarkerAlt />
      </button>

    </form>
  );
};

export default SearchBar;