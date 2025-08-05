import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

const App = () => (
  <TodoProvider>
    <h1>Lista de Tarefas</h1>
    <TodoForm />
    <TodoFilter />
    <TodoList />
  </TodoProvider>
);

export default App;