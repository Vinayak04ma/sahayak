import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { PersistGate } from 'redux-persist/integration/react'; // Import PersistGate
import { store, persistor } from './app/store'; 
import { AuthProvider } from './context/AuthContext';
// import { store } from './app/Store.js'
import { Provider } from 'react-redux';
createRoot(document.getElementById('root')).render(
    <Provider store={store}>
       <PersistGate loading={null} persistor={persistor}> 
 <BrowserRouter>
  <AuthProvider> {/* Wrap with AuthProvider */}
            <App />
          </AuthProvider>
 </BrowserRouter>
  </PersistGate>
   </Provider>

)
