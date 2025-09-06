import { Route, Routes } from "react-router-dom";
import Home from './pages/Home';
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateReport from "./pages/citizen/CreateReport";
import MyReports from "./pages/citizen/MyReports";
import EditReport from "./pages/citizen/EditReport";
import PrivateRoute from "./routes/PrivateRoute";
import Reports from "./pages/admin/Reports";
import MyWork from "./pages/worker/MyWork";
import MarkCompleted from "./pages/worker/MarkCompleted";

const App = () => {

  return <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/citizen" element={<PrivateRoute allowedRoles={['citizen']} />}>
        <Route path="my-reports" element={<MyReports />} />
        <Route path="create-report" element={<CreateReport />} />
        <Route path="edit-report/:reportID" element={<EditReport />} />
      </Route>


      {/* admin route  */}
      <Route path="/admin" element={<PrivateRoute allowedRoles={['admin']} />}>
        <Route path="reports" element={<Reports />} />
      </Route>

      {/* Worker Route  */}
      <Route path="/worker" element={<PrivateRoute allowedRoles={['worker']} />}>
        <Route path="my-work" element={<MyWork />} />
        <Route path="mark/:reportID" element={<MarkCompleted />} />
      </Route>

    </Routes>
  </>
};

export default App;