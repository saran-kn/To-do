
import { Provider } from 'react-redux';
import './App.css';
import Todo from './Components/Todo';
import boxicons from 'boxicons';
import store from './Components/Redux/Store/Store';


const  App=()=> {
 return <Provider store={store}>
  <Todo/>

 </Provider>
}

export default App;
