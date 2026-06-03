import Button from "../ReusableComponents/Button";
import "./Todo.css";
import noTask from "../Assets/noTask.jpg";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  completedTaskCreator,
  deleteAllTaskCreator,
  deleteDoneTaskCreator,
  deleteTaskCreator,
  editTaskCreator,
  setTaskCreator,
} from "../Redux/ActionCreator/TodoActionCreator";

const Todo = () => {
  const { allTask } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [tab, setTab] = useState("All");

  const createTask = (e) => {
    setTask(e.target.value);
  };

  const addTask = () => {
    if (task) {
      dispatch(
        setTaskCreator({
          id: allTask.length ? allTask[allTask.length - 1].id + 1 : 1,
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

  const fetchTab = (e) => {
    const { name } = e.target;
    setTab(String(name));
  };

  const switchTab = useMemo(() => {
    switch (tab) {
      case "All":
        return allTask;
      case "Done":
        return allTask.filter((item) => item.isCompleted);
      case "Todo":
        return allTask.filter((item) => !item.isCompleted);
      default:
        return allTask;
    }
  }, [tab, allTask]);

  const deleteDone = () => {
    dispatch(deleteDoneTaskCreator());
  };

  const deleteAll = () => {
    dispatch(deleteAllTaskCreator());
  };

  console.log();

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
            <Button
              className={tab === "All" ? "primary" : "secondary"}
              buttonName="All"
              name="All"
              handleClick={fetchTab}
            />
            <Button
              className={tab === "Done" ? "primary" : "secondary"}
              buttonName="Done"
              name="Done"
              handleClick={fetchTab}
            />
            <Button
              className={tab === "Todo" ? "primary" : "secondary"}
              buttonName="Todo"
              name="Todo"
              handleClick={fetchTab}
            />
          </div>
          <div className="todo-tab-list">
            {switchTab.length ? (
              switchTab.map((item) => {
                const { id, value, isCompleted } = item;
                return (
                  <div className="task-container" key={id}>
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
          <Button
            className="delete"
            buttonName="Delete Done Task"
            handleClick={deleteDone}
            isDisabled={switchTab.filter((item) => item.isCompleted).length ? false : true}
          />
          <Button
            className="delete"
            buttonName="Delete All Task"
            handleClick={deleteAll}
            isDisabled={!switchTab.length}
          />
        </div>
      </div>
    </div>
  );
};

export default Todo;
