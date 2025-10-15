import React, {useState} from 'react';

function SearchBar ({searchQuery,setSearchQuery}) {

    const handleSearch = (event) => {
        event.preventDefault()
    }

    return(
        <>
            <form onSubmit={handleSearch} >
                <input type="text" placeholder="Search Items..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
            </form>
        </>
    )
}
export default SearchBar