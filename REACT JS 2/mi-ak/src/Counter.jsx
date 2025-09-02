import { useEffect , useState, createContext, useContext, useRef } from "react";
import { dataContext } from "./Home";


function Counter (){

    const [count , setCount] = useState(0);

    let refCount = useRef(0);
    const data = useContext(dataContext);


    function inc(){
        setCount(count +1);
        refCount.current ++;
        console.log('count :' +count);
        console.log('refCount :' +refCount.current);
    }
    useEffect(() =>{
        //console.log(count)
        //console.log(refCount)
    },);

    return (
        <>
            <h2>{data}</h2>
            <h2 className="m-5">{count}</h2>
            <button  className="btn btn-primary mx-5" onClick={inc} type="button">Up</button>
            <button  className="btn btn-secondary " onClick={()=>{setCount(refCount.current)}} type="button">Update</button>
        </>
    );
}

export default Counter;