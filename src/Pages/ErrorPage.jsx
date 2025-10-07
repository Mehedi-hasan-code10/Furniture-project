// import React from 'react';
// import { useRouteError } from 'react-router';



// const ErrorPage = () => {
//     const error = useRouteError();
   
        
//   return <div>{error.message}</div>;
       
// };

// export default ErrorPage;

import React from 'react';
import { useRouteError } from 'react-router-dom';
import NavBar from '../Component/NavBar';
import Footer from '../Component/Footer';

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
      <div>
          <NavBar />
            <div style={{ textAlign: 'center', marginTop: '100px' }}>
          
      <h1>উফ! কিছু একটা ভুল হয়েছে 😢</h1>
      <p>{error.statusText || error.message}</p>
          </div>
          <Footer />
    </div>
  );
};

export default ErrorPage;
