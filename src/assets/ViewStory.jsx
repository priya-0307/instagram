import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
function ViewStory() {

    const {id,tot}=useParams();
    const[story,setStory]=useState(null);
   const  navigate=useNavigate();


    useEffect(()=>{
        fetch(`http://localhost:3000/story/${id}`)
        .then((data)=>data.json())
        .then(data =>setStory(data))
        .catch(error =>console.log(error))
    },[id]);

    if(id > tot || id <=0){
        navigate('/');
    }
  return (
    <div>
        
      {story ? <div className=" story-container">
        <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
        <img  className="story-image" src={story.image} alt="story" />
        <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
        </div>
      :<div>Loading</div>}
    </div>
  )
}

export default ViewStory
