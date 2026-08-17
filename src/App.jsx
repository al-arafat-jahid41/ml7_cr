import "./App.css";
import Footer from "./Footer/Footer";
import Navbar from "./Navbar/Navbar";
import IsMn from "./IssueManagement/IsMn";
import { Suspense } from "react";

const fetchIssue = async()=>{
  const result = await fetch("/data.json");
  return result.json();
}
function App() {
  const fetchPromise = fetchIssue();
  
  return (
    <>
      <Navbar></Navbar>
   <Suspense fallback={"Loading........"}>
      <IsMn fetchPromise = {fetchPromise}></IsMn>
   </Suspense>
      <Footer></Footer>
    </>
  );
}

export default App;
