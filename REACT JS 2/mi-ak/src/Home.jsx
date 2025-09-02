import { useEffect, useState , createContext} from "react";
import { Link , useNavigate } from "react-router-dom";
import Login from "./Login";

export const dataContext = createContext();

function Home (){
    const navigate = useNavigate();
    const [posts, setPosts] = useState(null);
    const data = "DataDta";  //this content in home, but we will try to show this in counter component..

    useEffect (() =>{

        const controller = new AbortController ();
        const signal = controller.signal;

        setTimeout(()=>{

        fetch('http://localhost:3000/posts' , {signal: signal})
            .then(response =>{
                return response.json()
            })
            .then((data) =>{
                setPosts(data);
                console.log(data);

            }).catch(err=>{
                console.log(err);
            })
        },);    

        //Cleanup function
        return ()=>{
            console.log('unMounted , cleaning up')   
            controller.abort();
        }
           
    }, []);

    return(

        <div className="container">
            <Link to='/Login'>Login</Link>

            <dataContext.Provider value={data}>
                <Login/>
                
            </dataContext.Provider>


            <Login/>

            <div className="row justify-content-center m-3">
                {posts && posts.map(post => {
                    return (
                        <div key={post.id} className="card m-3" style={{width :'18rem'}} onClick={()=>{navigate('/post/'+ post.id)}}>
                            <div className="card-body">
                                <h5 className="card-title">{post.title}</h5>
                                <p className="card-text">{post.body}</p>
                            </div>
                            
                            
                        </div> 
                    )
                })}
            </div> 
        </div>       
        
    );
}

export default Home;


//npx json-server --watch Data/db.json --port 3000 --static ./Data
//npx json-server --watch db.json --port 3000
