import Map from '../component/Map'
import SearchInput from '../component/SearchInput'

export default function MainPage(){
    return(
        <div class="main-page">
        <Map />
            <div class = "search-container" >
            <SearchInput/>
            </div>
        </div>
    )
}