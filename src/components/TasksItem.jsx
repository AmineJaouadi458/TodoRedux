import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import { useDispatch } from "react-redux";
import { removeItem, setDone, setUnDone, updateTask } from "../redux/toDoSlice";
import { useState } from "react";
function TasksItem({ title, isdone, id }) {
  const [show, setShow] = useState(false);
  const [updatedTitle, setUpdatedTitle] = useState(false);
  const dispatch = useDispatch();
  const handleDone = () => {
    dispatch(setDone(id));
  };
  const handleUndone = () => {
    dispatch(setUnDone(id));
  };
  const handleDeleteTask = () => {
    dispatch(removeItem(id));
  };
  const handleSetTaskTitle = (e) => {
    setUpdatedTitle(e.target.value);
  };
  const handleSave = () => {
    dispatch(updateTask({ id, title: updatedTitle }));
    setShow(false);
  };
  return (
    <div
      style={
        isdone
          ? {
              backgroundColor: "#00ff48",
            }
          : { backgroundColor: "#ff0000" }
      }
      id="task-item"
    >
      {show ? (
        <form>
          <input type="text" onChange={(e) => handleSetTaskTitle(e)} />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setShow(false)}>Cancel</button>
        </form>
      ) : (
        <>
          <h3>{title}</h3>
          <ButtonGroup aria-label="Basic example">
            {isdone ? (
              <Button onClick={handleUndone} variant="secondary">
                unDone
              </Button>
            ) : (
              <Button onClick={handleDone} variant="secondary">
                Done
              </Button>
            )}
            <Button onClick={() => setShow(true)} variant="secondary">
              Edit
            </Button>
            <Button onClick={handleDeleteTask} variant="secondary">
              Delete
            </Button>
          </ButtonGroup>
        </>
      )}
    </div>
  );
}

export default TasksItem;
