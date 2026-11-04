import "./App.css";
import Result from "./components/Result";
import Summary from "./components/Summary";
function App() {
  return (
    <div className="container">
      <Main>
        <Result />
        <Summary />
      </Main>
    </div>
  );
}

export default App;

function Main({ children }) {
  return <main className="card">{children}</main>;
}
