import Greeting from "./Greeting";
import Counter from "./Counter";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-2xl text-center space-y-6 w-96">
        <Greeting name="Kadia" />
        <Counter />
      </div>
    </div>
  );
}

export default App;