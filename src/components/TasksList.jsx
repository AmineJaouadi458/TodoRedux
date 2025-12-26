import { useSelector } from "react-redux";
import Alert from "react-bootstrap/Alert";
import "./style.css";
import TasksItem from "./TasksItem";
function TasksList() {
  const { tasks } = useSelector((store) => store.toDoReducer);
  console.log(tasks);
  return (
    <div id="tasks-list">
      {tasks.length > 0 ? (
        tasks.map((task, i) => <TasksItem {...task} key={i} />)
      ) : (
        <Alert variant="warning">
          <Alert.Heading>Hey,There are no tasks to be found !</Alert.Heading>
        </Alert>
      )}
    </div>
  );
}

export default TasksList;
