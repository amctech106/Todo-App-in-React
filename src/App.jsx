
import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])

  return( 
    <div className='main'>
<h1>Todo App</h1>
    <form action="">
    <div class="row g-3">
  <div class="col-sm-7">
    <input type="text" class="form-control" placeholder="City" aria-label="City"/>
  </div>
  <div class="col-sm">
    <input type="date" class="form-control" placeholder="State" aria-label="State"/>
  </div>
    <button type="button" class="btn-solid theme-primary">Primary</button>
</div>
  </form>
</div>
    )

}

export default App
