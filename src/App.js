import logo from './logo.svg';
import Demo from './Demo';
import Counter from './Counter';
import Dynamic from './Dynamic';
function App(){
  const obj={
    name:"Tharun",
    roll:235,
    dept:"CSE"
  }
  const arr=[1,2,3,4,5]
  return(
    <div>  
     <Demo test={obj}/>
     <Counter/>
     <Dynamic/>
     
    </div>
  );
}
export default App;
