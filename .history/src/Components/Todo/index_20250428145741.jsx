import Button from "../ReusableComponents/Button";
import "./Todo.css";
import noTask from "../Assets/noTask.jpg";
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  completedTaskCreator,
  deleteTaskCreator,
  editTaskCreator,
  setTaskCreator,
} from "../Redux/ActionCreator/TodoActionCreator";







const Todo = () => {
  const alltask = useSelector((state) => state.tasks.allTask);
  const dispatch = useDispatch();
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [tab,setTab]=useState("All")
  const tabs={
    All:alltask,
    Done:alltask.filter((item)=>{return item.isCompleted}),
    Todo:alltask.filter((item)=>{return !item.isCompleted})
}

  const createTask = (e) => {
    setTask(e.target.value);
  };

  const addTask = () => {
    if (task) {
      dispatch(
        setTaskCreator({
          id: alltask.length ? alltask[alltask.length - 1].id + 1 : 1,
          value: task,
          isCompleted: false,
        })
      );
    }
    setTask("");
  };

  const editTask = ({ id, value }) => {
    setTask(value);
    setEditId(id);
  };

  const updateTask = () => {
    dispatch(editTaskCreator({ id: editId, value: task, isCompleted: false }));
    setEditId(null);
    setTask("");
  };

  const completedTask = (id) => {
    dispatch(completedTaskCreator(id));
  };

  const deleteTask = (id) => {
    dispatch(deleteTaskCreator(id));
  };

  const fetchTab=(e)=>{
    const{name}=e.target
    setTab(String(name))
  }

  const switchTab=useMemo(()=>{
      switch(tab){
        case "All":
          return tabs.All
        case "Done":
          return tabs.Done
        case "Todo":
          return tabs.Todo
        default:
          return tabs.All
      }
  },[tab])

  console.log(switchTab)
 

  return (
    <div className="todo-main-container">
      <div className="todo-container">
        <div className="todo-input-main-container">
          <span className="todo-header">TodoInput</span>
          <div className="todo-input-container">
            <div className="todo-input-box">
              <box-icon name="menu" color="#405df8" size="md" />
              <input
                type="text"
                placeholder="New-Todo"
                value={task}
                onChange={createTask}
              />
            </div>
            {editId ? (
              <Button
                buttonName="Edit Task"
                className="primary"
                handleClick={updateTask}
              />
            ) : (
              <Button
                buttonName="Add New Task"
                className="primary"
                handleClick={addTask}
              />
            )}
          </div>
        </div>
        <div className="todo-list-container">
          <span className="todo-header">TodoList</span>
          <div className="todo-tab-buttons">
            <Button className={tab==="All" ? "primary" : "secondary"} buttonName="All" name="All" handleClick={fetchTab}/>
            <Button className={tab==="Done" ? "primary" : "secondary"} buttonName="Done" name="Done" handleClick={fetchTab}/>
            <Button cclassName={tab==="Todo" ? "primary" : "secondary"} buttonName="Todo" name="Todo" handleClick={fetchTab}/>
          </div>
          <div className="todo-tab-list">
            {alltask.length ? (
              switchTab.map((item) => {
                const { id, value, isCompleted } = item;
                return (
                  <div className="task-container">
                    {isCompleted ? (
                      <span>
                        <del>{item.value}</del>
                      </span>
                    ) : (
                      <span>{item.value}</span>
                    )}
                    <div className="task-icons">
                      <box-icon
                        name="check-circle"
                        color="#238c01"
                        onClick={() => completedTask(id)}
                      />
                      {!isCompleted && (
                        <box-icon
                          name="edit-alt"
                          type="solid"
                          onClick={() => editTask(item)}
                        />
                      )}
                      <box-icon
                        name="trash"
                        color="#ff0c00"
                        onClick={() => deleteTask(id)}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <img src={noTask} alt="no task found" />
            )}
          </div>
        </div>
        <div className="todo-delete-buttons">
          <Button className="delete" buttonName="Delete Done Task" />
          <Button className="delete" buttonName="Delete All Task" />
        </div>
      </div>
    </div>
  );
};

export default Todo;
