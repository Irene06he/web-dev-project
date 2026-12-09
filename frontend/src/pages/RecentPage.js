import '../styles/MainPage.css'

export default function RecentPage(){
    return(
    /*share similar layout with saved Page */
     <div class="saved-container">
        <div class="card-container">
            <div class="card-content">
            <p class="recent-title">Store Name:(can be redirect to the card)</p>
            <p class="recent-address">Address</p>
            <p class= "recent-text">You viewed this address on 12/7/2026</p>
            </div>
        </div>
    </div>
    )
}