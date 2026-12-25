import { createRoot } from 'react-dom/client';
import Patient from './Patient.jsx';
import Staff from './Staff.jsx';
import './style.css';
const staff = location.pathname === '/staff';
createRoot(document.getElementById('root')).render(<>
  <header><span className="logo">QueueLess</span>
    <a href={staff ? '/' : '/staff'}>{staff ? 'Patient page' : 'Staff sign in'}</a></header>
  {staff ? <Staff /> : <Patient />}
</>);
