import { Link } from "react-router-dom";

function NotFound (){
    return (
        <>
        <h2>404 Page Not Found</h2>
        <a className="btn btn-primary" href="/">Home</a>
        <Link className="btn btn-danger" to="./Login">Login</Link>
        {/* <Link className="btn btn-primary" to='/Login'>Login</Link> */}
        </>
    );
}

export default NotFound;