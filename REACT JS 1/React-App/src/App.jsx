import './App.css'




import CourseList from './CourseList'
import Footer from './Footer';
import Navbar from './Navbar';







//we can not put two componet in one function so, we used empty tag -<></>-
function App() {
  return (
    <>
    <Navbar/>
    <CourseList/>
    <Footer/>
   
   </>
  );
}

export default App

