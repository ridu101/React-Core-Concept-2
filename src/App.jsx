
import './App.css'
// import Counter  from './Counter';
// import Batsman from '../Batsman';
// import Users from './Users';
// import Friends from './Friends';
import { Suspense } from 'react';
import Posts from './Posts';

// // Api For users
// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users'
// ).then ( res => res.json())

// Api For Friends
// const fetchFriends= async () => {
//   const res = await fetch('https://jsonplaceholder.typicode.com/users');
//   return res.json();
// }

// Api for Posts
const fetchPosts = async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}
function App() {

  // const friendsPromise = fetchFriends();
  const postPromise= fetchPosts();

  return (
    <>

    
     <h1>React Core Concept Part-2</h1>
      {/* <Suspense  fallback={<h2>Loading.......</h2> }>
        <Users fetchUsers= {fetchUsers}></Users>
      </Suspense> */}

      {/* <Suspense fallback={<h2>Friends are coming to Give Treat....</h2>}> 
      <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}

      <Suspense fallback={<h2>Posts are coming soon.......</h2>} >
      <Posts postPromise={postPromise} ></Posts>
       </Suspense>

      {/* <Counter></Counter>
      <Batsman></Batsman> */}
      
    
    </>
  )
}

export default App
