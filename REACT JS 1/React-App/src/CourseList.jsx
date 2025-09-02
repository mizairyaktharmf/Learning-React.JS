import Course from './Course'
import useFetch from './useFetch';
// import html from './assets/html.png';
// import css from './assets/css.png';
// import js from './assets/js.png';
// import react from './assets/react.png';
// import mern from './assets/mern.png';
// import html_training from './assets/html_training.png';
// import css_training from './assets/css_training.png';
// import js_training from './assets/js_training.png';
// import react_internship from './assets/react_internship.png';




function CourseList(){

    //const [courses , setCourses] = useState(null);
    const [courses , error] = useFetch("http://localhost:3000/courses")

    function handleDelete (id){
        const newCourses = courses.filter((course) => course.id != id)
        setCourses(newCourses);
    }
    //courses.sort((x,y) => y.price -x.price)
    //const vfmCourses = courses.filter((course) =>course.price<600)

    if(!courses){
        return (
        <>
            {!error && <img className='img' src='Data\assets\loading.gif'></img>}
            {error &&<p>{error}</p>}
        </>
    )
    }
    const courseslist = courses.map((course)=> <Course
           key ={course.id}
           name = {course.name}
           image = {course.image}
           price = {course.price}
           rating = {course.rating}
           id = {course.id}
           delete = {handleDelete}/>)


    return (
        <>
        {courseslist}
        </>

    );
}

export default CourseList

//npx json-server --watch data/dummyData.json --port 3000 --static ./data