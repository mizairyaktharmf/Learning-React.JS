import { useState } from "react";
import { useParams } from "react-router-dom";

function Post (){
    const {id} = useParams();
    const [post , setPost] = useState(null);

    fetch('http://localhost:3000/posts' + id)
            .then(response =>{
                return response.json()
            })
            .then((data) =>{
                setPost(data);
                console.log(data);

            }).catch(err=>{
                console.log(err);
            })

    return(
        <div>
           {!post && <div className="container m-5">
                Post:{id}
                <h2>{post.title}</h2>
                <h4>{post.body}</h4>
           </div>}

        </div>
    )
}

export default Post;