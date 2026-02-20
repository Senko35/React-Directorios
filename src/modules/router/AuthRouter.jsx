import { Navigate, Route, Routes } from "react-router-dom";
import Response200 from "../response/Response200";
import Error401 from "../error/Error401";
import Response201 from "../response/Response201";
import Error403 from "../error/Error403";


export default function AuthRouter () {
    return(<>

        <Routes>
            <Route path="/" element={ <Navigate to="/home" />} />
            <Route path="/home" element={ <Response200 /> } />
            <Route path="/users" element={ <Error401 /> } />
            <Route path="/auth/*" element={ <Response201 /> } />
            <Route path="*" element={ <Error403 />} />
            
        </Routes>

    </>)
}