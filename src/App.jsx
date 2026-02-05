import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import UserForm from "./components/UserForm";
import Question from "./components/Question";
import Results from "./components/Results";

function App() {
  const questions = [
    {
      question: "What's your favorite color?",
      options: [
        { text: "Red 🔴", element: "Fire" },
        { text: "Blue 🔵", element: "Water" },
        { text: "Green 🟢", element: "Earth" },
        { text: "Yellow 🟡", element: "Air" },
      ],
    },
    {
      question: "Which environment do you feel most drawn to?",
      options: [
        { text: "Volcano 🌋", element: "Fire" },
        { text: "Ocean 🌊", element: "Water" },
        { text: "Forest 🌲", element: "Earth" },
        { text: "Open sky ☁️", element: "Air" },
      ],
    },
    {
      question: "How do you usually handle stress?",
      options: [
        { text: "Let it out immediately 🔥", element: "Fire" },
        { text: "Stay calm and adapt 💧", element: "Water" },
        { text: "Ground myself and push through 🌱", element: "Earth" },
        { text: "Step back and think it through 🌬️", element: "Air" },
      ],
    },
    {
      question: "Which trait describes you best?",
      options: [
        { text: "Passionate 🔥", element: "Fire" },
        { text: "Empathetic 💧", element: "Water" },
        { text: "Reliable 🌱", element: "Earth" },
        { text: "Curious 🌬️", element: "Air" },
      ],
    },
    {
      question: "What's your ideal weekend?",
      options: [
        { text: "Adventure and excitement 🚀", element: "Fire" },
        { text: "Relaxing near water 🏖️", element: "Water" },
        { text: "Nature walks or gardening 🌳", element: "Earth" },
        { text: "Reading, dreaming, or traveling ✈️", element: "Air" },
      ],
    },
  ];

  const keywords = {
    Fire: "fire",
    Water: "water",
    Earth: "earth",
    Air: "air",
  };


  const elements = {};
  questions.forEach((q) => {
    q.options.forEach((opt) => {
      elements[opt.text] = opt.element;
    });
  });

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState("");
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleAnswer(answer) {
    setAnswers((prev) => [...prev, answer]);
    setCurrentQuestionIndex((prev) => prev + 1);
  }

  function handleUserFormSubmit(name) {
    setUserName(name);
  }

  function determineElement(answers) {
    const counts = {};

    answers.forEach((answer) => {
      const elementType = elements[answer];
      if (elementType) {
        counts[elementType] = (counts[elementType] || 0) + 1;
      }
    });

    if (Object.keys(counts).length === 0) return "Fire";


    return Object.keys(counts).reduce((a, b) =>
      counts[a] > counts[b] ? a : b
    );
  }

  async function fetchArtwork(keyword) {
    try {
      setLoading(true);

      const searchResponse = await fetch(
        `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${keyword}&hasImages=true`
      );
      const searchData = await searchResponse.json();

      if (!searchData.objectIDs || searchData.objectIDs.length === 0) {
        setArtwork(null);
        return;
      }

      const randomId =
        searchData.objectIDs[
        Math.floor(Math.random() * Math.min(searchData.objectIDs.length, 100))
        ];

      const objectResponse = await fetch(
        `https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomId}`
      );
      const objectData = await objectResponse.json();


      if (objectData.primaryImageSmall) {
        setArtwork({
          title: objectData.title || "Untitled",
          artist: objectData.artistDisplayName || "Unknown Artist",
          image: objectData.primaryImageSmall,
          date: objectData.objectDate,
        });
      } else {


        await fetchArtwork(keyword);
      }
    } catch (error) {
      console.error("Artwork fetch failed:", error);
      setArtwork(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (currentQuestionIndex === questions.length && answers.length > 0) {
      const selectedElement = determineElement(answers);
      setElement(selectedElement);
      fetchArtwork(keywords[selectedElement]);
    }
  }, [currentQuestionIndex, answers]);


  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setElement("");
    setArtwork(null);
  };

  return (
    <div className="app">
      <Header />

      <Routes>
        <Route
          path="/"
          element={<UserForm onSubmit={handleUserFormSubmit} />}
        />

        <Route
          path="/quiz"
          element={
            currentQuestionIndex < questions.length ? (
              <Question
                question={questions[currentQuestionIndex].question}
                options={questions[currentQuestionIndex].options}
                onAnswer={handleAnswer}
                currentQuestion={currentQuestionIndex + 1}
                totalQuestions={questions.length}
              />
            ) : (
              <Results
                userName={userName}
                element={element}
                artwork={artwork}
                loading={loading}
                onRestart={resetQuiz}
              />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default App;