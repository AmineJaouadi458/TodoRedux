import "./App.css";
import AddTaskForm from "./components/AddTaskForm";
import TasksList from "./components/TasksList";
function App() {
  return (
    <div id="App">
      <AddTaskForm />
      <TasksList />
    </div>
  );
}

export default App;
