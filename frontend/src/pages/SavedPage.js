import SavedCard from '../component/SavedCard'
import restroom from '../data/restrooms.json'
import '../styles/MainPage.css'
import {useNavigate} from 'react-router-dom'

export default function SavedPage(){

    const navigate = useNavigate()

    return(
        <div class="saved-page">
            <button >Go Back</button>
            {restroom.map((item) => (
                <SavedCard
                key={item.id}
                bathroom={item}
                />
            ))}
        </div>
    )
}