import Map from '../component/Map'
import SearchInput from '../component/SearchInput'

export default function MainPage({searchTerm,setSearchTerm}) {

    function handleSubmit(searchTerm) {
        setSearchTerm(searchTerm);
    }
    return (
        <div class="main-page">
            <Map />
            <div class="search-container" >
                <SearchInput onSearch={handleSubmit} />
            </div>
        </div>
    )
}