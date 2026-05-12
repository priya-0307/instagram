import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Suggestions() {

  const[profile,setProfile]=useState(null);

  const[suggestions,setSuggestions]=useState([]);
  useEffect(()=>{
    fetch("http://localhost:3000/profile")
    .then((data)=>data.json())
    .then((data) =>setProfile(data))
    .catch(error =>console.log(error))

    fetch("http://localhost:3000/suggestions")
    .then((data)=>data.json())
    .then((data) =>setSuggestions(data))
    .catch(error =>console.log(error))
  },[])


  const handleFollow=async(id,username) =>{
    axios.post('http://localhost:3000/followers',{"id":id,"username":username})
      .then(alert('followed'))
      .catch(error =>console.log(error))
  }
  return (
    <div>
      <div className="suggestions w-75 m-4">
      { profile ?
      <div className="d-flex">
              <img className=" dp rounded-circle" src={profile.profilePic} alt="profile_pic"/>
              <h5>{profile.username}</h5>
              <p className="ms-auto text-primary" > Switch</p>
            </div>
            :<p>Loading...</p>
      }
            <div className="d-flex ">
              <p>Suggested for you</p>
              <b className="ms-auto">See All</b>
              </div>
  </div >

       {suggestions.length > 0 ? (

        <div className="suggestions w-75 m-4">
          {suggestions.map((suggestions) => (

            <div  key={suggestions.id}>

              <div className="d-flex">
                <img
                  className="dp rounded-circle"
                  src={suggestions.profilePic}
                  alt="profile_pic"
                />

                <h5 className="sug">{suggestions.username}</h5>
                <a className="  ms-auto text-primary " onClick={() =>{handleFollow(suggestions.id,suggestions.username)}}>Follow</a>
              </div>

            </div>

          ))}
        </div>

      ) : (
        <div>Loading...</div>
      )}
 
    </div>
  )
}

export default Suggestions
