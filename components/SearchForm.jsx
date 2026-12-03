export const SearchForm = ({ searchText,setSearchText,handleSearch,clearSearch }) => {
    return (
        <form
            className="flex justify-center gap-2 w-full"
            onSubmit={(e) => {
                e.preventDefault()
                handleSearch()
            }}>
            <input
                type="text"
                className="input input-bordered"
                placeholder="Terméknév vagy márka..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}/>

            <button
                type="submit"
                className="btn btn-primary"
                disabled={searchText.trim() === ""}>
                Keresés
            </button>

            <button
                type="button"
                className="btn btn-neutral"
                onClick={clearSearch}>
                Törlés
            </button>
        </form>
    )
}