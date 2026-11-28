import CustomersPage from "./features/customers/pages/CustomersPage";
import "./App.css";
import { useEffect } from "react";
import { testSupabaseConnection } from "./services/connectionTest";

function App() {
  useEffect(() => {
    testSupabaseConnection();
  },[]);

  return (
    <div className="App">
      <h1>Second-Hand Comic Books Store</h1>
      <CustomersPage />
    </div>
  );
}

export default App;
