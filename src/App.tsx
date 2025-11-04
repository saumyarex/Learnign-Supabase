import { useEffect, useState } from "react";
import "./App.css";
import Auth from "./components/Auth";
import TaskManger from "./components/TaskManger";
import { supabase } from "./supabase-clint";
function App() {
  const [session, setSession] = useState<any>();

  const fetchSession = async () => {
    const currentSession = await supabase.auth.getSession();
    console.log(currentSession);

    setSession(currentSession.data.session);
  };

  useEffect(() => {
    fetchSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    console.log("Logout");
    const { error } = await supabase.auth.signOut();
    if (error) console.error("Error signing out :", error.message);
  };

  return (
    <>
      {session ? (
        <>
          {" "}
          <TaskManger session={session} />{" "}
          <button onClick={logout}>Logout</button>{" "}
        </>
      ) : (
        <Auth />
      )}
    </>
  );
}

export default App;
