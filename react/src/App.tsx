import { Link, Outlet, Route, Routes } from "react-router";
import { sendXEvent, useXPixelPageViews } from "./x-pixel";

function Layout() {
  useXPixelPageViews();

  return (
    <>
      <nav>
        <Link to="/">Home</Link> <Link to="/about">About</Link>
      </nav>
      <Outlet />
    </>
  );
}

function Home() {
  return (
    <>
      <h1>This is the Home page</h1>
      <button
        type="button"
        onClick={() =>
          sendXEvent(import.meta.env.VITE_X_PURCHASE_EVENT_ID, {
            value: 10,
            currency: "USD",
          })
        }
      >
        Buy $10
      </button>
    </>
  );
}

function About() {
  return <h1>This is the About page</h1>;
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}
