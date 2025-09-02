import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
// import styles from './Course.module.css'

//import HTML from './assets/html.png'

// const course1 = "HTML Course"
// const price1 = "250AED"


function Course(props){
    //let purchased = false
    //const [state, setState] = useState(initialValue); -- useState syntax--
    /* 
    state → current value
    setState → function to update that value
    initialValue → starting value of the state
     */
    const [purchased , setPurchased] =useState(false)
    const [discount , setDiscount] =useState(props.price)
    

    function disCourse (disPrice){
        setDiscount(discount-disPrice);
    }

    function BuyCourse (discount50){
        //alert(props.name + "purchased with" + discount50 + "% discount," + "orginal price is" + props.price);
        console.log(props.name , "purchased with" , discount50 , "% discount," , "orginal price is" , props.price);
        setPurchased(true);
        console.log(purchased);
    }

    return(
        props.name &&<div className= "card">
            <img src={props.image} alt="" />
            {/* printing variable in html tags */}
            <h5>{props.name}</h5>
            <button className='btn' onClick={() =>{disCourse(50)}}>Discount</button>
            <p className='pbold'>{discount}</p>
            {/* <span>Rating : {props.rating}</span> */}
            <p  className='changebold'>Copyright- </p>
            <button className='btn' onClick={() =>{BuyCourse(50)}}>Buy Now</button>
            <p>{purchased ? "Already Purchased" : "Get it Now"}</p>
            <button className='btn' onClick={() =>{handleDelete(course.id)}}>Delete the Post</button>
            
        </div>
    );
 
    
}

Course.defaultProps = {
    name : "Wants you to join",
    price : 50 ,
    rating : 5
};

Course.propTypes = {
    name : PropTypes.string,
    rating : PropTypes.number,
    show : PropTypes.bool,
    price : PropTypes.number
};
export default Course