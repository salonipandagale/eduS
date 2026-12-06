
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Results from "./pages/Results";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="bg-edus-ivory min-h-[65vh] flex items-center justify-center px-5">
      <div className="text-center max-w-xl py-24">

        <p className="section-label">COMING SOON</p>

        <h1 className="section-heading mt-5">
          {title}
        </h1>

        <div className="gold-divider mx-auto mt-6" />

        <p className="section-description mt-6">
          We are working on bringing you a better learning
          experience. Stay connected with eduS.
        </p>

      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen flex flex-col">

        <Navbar />

        <div className="flex-grow">

          <Routes>
            <Route path="/results" element={<Results />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route
              path="/courses"
              element={<PlaceholderPage title="Explore Our Courses" />}
            />

            <Route
              path="/courses/:courseId"
              element={<PlaceholderPage title="Course Details" />}
            />

            <Route
              path="/results"
              element={<PlaceholderPage title="Student Achievements" />}
            />

            <Route
              path="/contact"
              element={<PlaceholderPage title="Get in Touch" />}
            />

            <Route
              path="*"
              element={<PlaceholderPage title="Page Not Found" />}
            />

          </Routes>

        </div>

        <Footer />

      </div>

    </BrowserRouter>
  );
}
