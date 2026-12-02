import SavedCard from '../component/SavedCard'
import mockData from '../data/mockData'
import '../styles/MainPage.css'

export default function SavedPage(){
    console.log(mockData)
    return(
        <div class="saved-page">
            {mockData.map((item) => (
                <SavedCard
                key={item.id}
                bathroom={item}
                />
            ))}
        </div>
    )
}