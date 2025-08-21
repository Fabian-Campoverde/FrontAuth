
import { Provider } from 'react-redux'
import './App.css'
import { AppRouter } from './routes/AppRouter'
import { persistor, store } from './store'
import { PersistGate } from 'redux-persist/integration/react'

function App() {
  

  return (
    // <>
    //   <div className="bg-red-500" >
    //     <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
          
    //     </a>
    //     <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Vite + React</h1>
    //   <div className="bg-red-500">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.tsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p>
    // </>
    <Provider store={store}>
<PersistGate persistor={persistor} >
<AppRouter />
</PersistGate>
   
    </Provider>
  )
}

export default App
