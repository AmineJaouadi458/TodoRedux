import "./style.css";
import { addNewTask } from "../redux/toDoSlice";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { useDispatch } from "react-redux";
function AddTaskForm() {
  const [newTasksTitle, setNewTasksTitle] = useState("");
  const dispatch = useDispatch();
  const handleChange = (e) => {
    setNewTasksTitle(e.target.value);
  };
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTasksTitle.trim()) return;
    dispatch(addNewTask(newTasksTitle));
    setNewTasksTitle("");
  };
  return (
    <Form id="add-tasks-form">
      <Form.Group>
        <Form.Label>Add New Tasks</Form.Label>
        <Form.Control
          size="lg"
          type="text"
          placeholder="Enter tasks"
          value={newTasksTitle}
          onChange={(e) => handleChange(e)}
        />
      </Form.Group>
      <Button onClick={handleAddTask} size="lg" variant="dark">
        Add
      </Button>
    </Form>
  );
}

export default AddTaskForm;
