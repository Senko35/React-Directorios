import { useEffect, useState } from 'react'
import PublicRouter from './modules/router/PublicRouter';
import AuthRouter from './modules/router/AuthRouter';

function App() {
  const [session, setSession] = useState(true);
  
  return (<>
    {session ? (
      <AuthRouter setSession={setSession}/>
    ) : (
      <PublicRouter setSession={setSession}/>
    )}
  </>
  );
}

export default App
