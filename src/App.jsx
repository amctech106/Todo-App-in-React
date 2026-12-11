import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [date, setDate] = useState([]);
  

  const formHandle = (evt) => {
    evt.preventDefault();

    const todo = evt.target[0].value;
     setTodos([...todos, todo])
  };

const btnHandle=()=>{
  return ({formHandle},{dateHandle} )
}


const dateHandle=(event)=>{
const dateValue =event.target.value;
setDate([...date,dateValue])
console.log(dateValue)

}

  return (
    <div className="main">
<marquee style ={{backgrounColor:"yellow", color:"green"}}>Work is Continue </marquee>
      
      <h1 className="heading">TODO APP</h1>
      <form onSubmit={formHandle}>


        <div class="row g-3">
          <div class="col-4">
            <input type="text" class="form-control" placeholder="Add Todo" />
          </div>


          <div class="col-3">
            <input
              type="date"
              class="form-control"
              placeholder="Select Date"
              
              onClick={dateHandle}
            />
          </div>

          <button  onClick={btnHandle} type="submit" class="btn-solid btn theme-primary">
            Add
          </button>
          <button type="button" class="btn-solid btn theme-warning">
            Edit
          </button>
          <button type="button" class="btn-solid btn theme-danger">
            Delete
          </button>
        </div>
      </form>
      <div className="result">{todos.map((elm, index)=>{
        return(
         <p className="todo"><span className="serial">{ index +1}-</span>  {elm}</p>
       )
      })}</div>
      <div className="dateResult">{date.map((element)=>{
        return(
         <p className="showDate">{element}</p>
       )
      })}</div>
    </div>
  );
}

export default App;
