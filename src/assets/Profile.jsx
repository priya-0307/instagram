import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Profile() {

    const [profile,setProfile]=useState(null);

    const[followers,setFollowers]=useState([])

    const[unfollowed,setUnfollowed]=useState(0);
    useEffect(()=>{
        axios.get('http://localhost:3000/profile')
        .then(data =>{setProfile(data.data);console.log(data)})
        .catch(error =>console.log(error))

        axios.get('http://localhost:3000/followers')
        .then(data =>setFollowers(data.data))
        .catch(error =>console.log(error));
    },[unfollowed])

    function HandleOnChange(e){
        setProfile(prev =>({
            ...prev,[e.target.name]:e.target.value
        }))
    }
    const handleUpdate= async ()=>{
        axios.put('http://localhost:3000/profile',profile)
        .then(console.log("updated"))
        .catch(error => console.log(error))
    }

    const handleUnfollow=async(id) =>{
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert("unfollow"))
        .then (setUnfollowed(!unfollowed))
        .catch(error =>console.log(error))
    }


    
    return (
    <div className="m-5">
      {profile ? (<div>
        <img src={profile.profilePic} alt="profile" className=" profile rounded-circle"/>
        <h5>{profile.username}</h5>

        <input type="text"
        value={profile.username}
        name="username"
        className="form-control my-4"
        onChange={HandleOnChange}
        />
        <input type="text"
        name="profilePic"
        value={profile.profilePic}
        className="form-control my-4"
        onChange={HandleOnChange}/>
        <button className="btn btn-primary my-4"
        onClick={handleUpdate}>Update</button>

      </div>):(<div>Loading...</div>)}

      {followers.length >0 ?(followers.map(follower =>
      <div key={follower.id} className="d-flex my-2">
       {follower.username}
       <button className="btn btn-secondary ms-auto" onClick={()=>{handleUnfollow(follower.id)}}>UnFollow</button>
      </div>)):(
        <div>Loading page....</div>
      )}
    </div>
  )
}

export default Profile
