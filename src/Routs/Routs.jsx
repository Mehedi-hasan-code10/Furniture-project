import { createBrowserRouter } from "react-router";

import Home from "../Pages/Home";
import Products from "../Pages/Products";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist";
import ProductsDetailsPage from "../Pages/ProductsDetailsPage";




 const router = createBrowserRouter([
  {
    path: "/",
     element: <MainLayout></MainLayout>,
     errorElement: <ErrorPage></ErrorPage>,
         hydrateFallbackElement: <div>Loading...</div>,
         children: [
              {
             index: true,
             element: <Home />,
         

             },
              {
    path: "/products",
    element: <Products />,
  },
              {
    path: "/wishlist",
    element: <Wishlist />,
           },
              
                      {
    path: "/products/:id",
    element: <ProductsDetailsPage />,
  },
        
    ]
   },
  
 
 
 ]);

 export default router;