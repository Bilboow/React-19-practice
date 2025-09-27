//import { Suspense } from "react"
//import Theme from "./component/useContext/Theme"
//import Form from "./component/Action/Form"

//import Count from "./component/useActionState/Count"
import { useState, useTransition } from "react";
import Contact from "./component/useTransition/Contact";
import Home from "./component/useTransition/Home"
import Post from "./component/useTransition/Post";
//import Form from "./component/useFormStatus/Form"

//import TodoFetch from "./component/use/TodoFetch"



{/*const App = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Theme/>
    </Suspense>
  )
}*/}

const App = () => {
  const [actionTab, setActionTab] = useState("home");

  //const something = useTransition()
  //console.log(something)

  const [isPending,startTransition]= useTransition();
  
  const handleTabChange =(tab)=>{
    startTransition(()=>setActionTab(tab));
  }
    const renderContext =()=>{
        switch (actionTab) {
            case 'home':
                return <Home/>
            case 'posts':
                return <Post/>
            case 'contact':
                return <Contact/>    
        
            default:
                return <Home/>
        }
    }
  return (
    <div>
      {/*<Form/>
      <Form/>
      <Count/>*/}
      <div className="tabs">
            <button className="border-2 m-1" onClick={()=>handleTabChange('home')}>Home</button>
            <button className="border-2 m-1" onClick={()=>handleTabChange('posts')}>Post</button>
            <button className="border-2 m-1" onClick={()=>handleTabChange('contact')}>Contact</button>
        </div>
        {isPending && <p>Loding...</p>}
        <div className="content">{renderContext()}</div>
    </div>
  )
}

export default App