import { useState , useEffect} from 'react';

const useFetch = (url) =>{
        const [data , setData] = useState(null);
        const [error , setError] = useState(null);


        useEffect(()=>{
            //setTimeout method will apply a delay for this function,,, 
        setTimeout(()=>{
            console.log("use Effect called")
            //fetch will give promise
            fetch(url)
            .then((responce) =>{
                if(!responce.ok){
                    throw Error ("Could not retrive data")
                }
                
                console.log(responce);
                return responce.json()            
            }).then((data) =>{setData(data)})
            .catch((error)=>{
                console.log(error.message)
                setError(error.message)
            })
    
        },1000)    
        }, []); //to call useEffect [] inthis array we have to give something if we give courses when we click how many times we clicked we it will call that useEffect function

        return[data , error]


}

export default useFetch;