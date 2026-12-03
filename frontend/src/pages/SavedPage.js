import SavedCard from '../component/SavedCard'
import mockData from '../data/mockData'
import '../styles/MainPage.css'
import {useNavigate} from 'react-router-dom'

export default function SavedPage(){

    const navigate = useNavigate()

    return(
        <div class="saved-page">
            <button >Go Back</button>
            {mockData.map((item) => (
                <SavedCard
                key={item.id}
                bathroom={item}
                />
            ))}
        </div>
    )
}