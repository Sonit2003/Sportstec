import {

  useEffect,

  useState

} from "react";

import axios from "axios";

import {

  Navigate

} from "react-router-dom";


function ProtectedRoute({

  children

}) {

  const [loading, setLoading] =
    useState(true);

  const [isAuthenticated,
    setIsAuthenticated] =
    useState(false);




  useEffect(() => {

    checkUser();

  }, []);




  const checkUser =
    async () => {

      try {

        await axios.get(

          "http://localhost:5000/auth/me",

          {

            withCredentials:
            true

          }

        );


        setIsAuthenticated(
          true
        );

      }

      catch(error){

        setIsAuthenticated(
          false
        );

      }

      finally {

        setLoading(
          false
        );

      }

    };






  if(loading){

    return <h3>
      Loading...
    </h3>;

  }




  if(
    !isAuthenticated
  ){

    return (
      <Navigate
        to="/login"
      />
    );

  }




  return children;

}

export default ProtectedRoute;