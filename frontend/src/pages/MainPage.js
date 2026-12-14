import Map from '../component/Map'
import SearchInput from '../component/SearchInput'

import { useState } from 'react';

export default function MainPage() {

    const [searchTerm, setSearchTerm] = useState('');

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