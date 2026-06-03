
import './App.css';
import Todo from './Components/Todo';
import boxicons from 'boxicons';
import { Provider ,store} from 'react-redux';

const  App=()=> {
 return <Provider store={store}>
  <Todo/>
 </Provider>
}

export default App;
