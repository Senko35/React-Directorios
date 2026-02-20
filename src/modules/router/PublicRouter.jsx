import {Routes, Route, Navigate} from "react-router-dom";
import Response200 from "../response/Response200";
import Error403 from "../error/Error403";
import Error401 from "../error/Error401";


export default function PublicRouter () {

    return(
        <>
        <Routes>
            <Route path="/" element={ <Navigate to="/login" /> } />
            <Route path="/login" element={ <Response200/> } />
            <Route path="/register/user" element={ <Navigate to="/" />} />

            <Route path="/home" element={ <Error403 /> } />
            <Route path="/users" element={ <Navigate to="/home" />} />
            <Route path="/auth/*" element={ <Error401/> } />
        </Routes>
        </>
    );
}