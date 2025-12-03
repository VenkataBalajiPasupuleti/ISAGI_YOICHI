import React from 'react'

const SearchBar = ({ placeholder = 'Search...', value, onChange }) => {
    return (
        <div className="mb-4">
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-2 border rounded-md bg-[#f3f3f7] text-[#1a1a1a] hover:bg-[#e6e6ea] focus:outline-none"
            />
        </div>
    )
}

export default SearchBar
