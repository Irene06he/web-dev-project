import RestroomCard from '../component/RestroomCard'

export default function ReviewPage({isLoggedIn,user}) {


  return (

    //for look at how restroom card looks like
    <RestroomCard isLoggedIn={isLoggedIn} user={user}/>

  );
}