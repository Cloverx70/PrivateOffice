import React from "react";

interface SearchInputProps {
  pattern: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  pattern,
  onChange,
  placeholder = "Search for User...",
}) => {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={pattern === "all" ? "" : pattern}
      onChange={(e) => onChange(e.target.value)}
      className="w-80 h-8 p-2  focus:outline-none border-2 text-sm placeholder:text-custom-grey text-custom-grey border-custom-grey"
    />
  );
};

export default SearchInput;
