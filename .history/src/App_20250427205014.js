
import './App.css';
import Todo from './Components/Todo';
import boxicons from 'boxicons';
import { Provider} from 'react-redux';
import s

const  App=()=> {
 return <Provider store={store}>
  <Todo/>
 </Provider>
}

export default App;
