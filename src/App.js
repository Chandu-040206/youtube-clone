import { Provider } from "react-redux";
import Body from "./components/Body";
import MainContainer from "./components/MainContainer"
import Header from "./components/Header";
import appStore from "./utils/appStore";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import WatchPage from "./components/WatchPage";
import Demo from "./components/Demo";

const appRouter = createBrowserRouter([{
  path:"/",
  element:<Body/>,
  children:[
    {
      path:"/",
      element:<MainContainer/>
    },
    {
      path:"/watch",
      element:<WatchPage/>
    },
    {
      path:"/demo",
      element:<Demo/>
    },
  ]
}])

function App() {
  return (
    <Provider store={appStore}>
    <div >
      <Header/>
      <RouterProvider router={appRouter}/>
    </div>
    </Provider>
  );
}

export default App;
