import SavedCard from '../component/SavedCard'
import restroom from '../data/restrooms.json'
import '../styles/MainPage.css'

export default function SavedPage({openReviewCard,setOpenReviewCard}){


    return(
        <div class="saved-page">
            {restroom.map((item) => (
                <SavedCard
                key={item.id}
                bathroom={item}
                />
            ))}
        </div>
    )
}