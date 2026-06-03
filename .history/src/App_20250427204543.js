import logo from './logo.svg';
import './App.css';
import Todo from './Components/Todo';
import boxicons from 'boxicons';
import { Provider } from 'react-redux';

const  App=()=> {
 return <Provider store={store}>
  <Todo/>
 </Provider>
}

export default App;
