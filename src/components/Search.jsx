import "./Search.css";
import SearchIcon from "@mui/icons-material/Search";

export const Search = ({ handleSearchNote }) => {
  return (
    <>
      <div className="search">
        <SearchIcon />
        <input
          type="text"
          placeholder="type to search..."
          onChange={(e) => handleSearchNote(e.target.value)}
        />
      </div>
    </>
  );
};
