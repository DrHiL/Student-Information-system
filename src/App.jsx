import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App(){
  return (
    <BrowserRouter basename="/Student-Information-System">
    <AppRoutes />  
    </BrowserRouter>
  );
}

export default App; 

