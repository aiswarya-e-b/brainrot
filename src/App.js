import React, { useState } from "react";
import "./App.css";

const dumbQuestions = [
  {
    q: "If I eat myself, will I become twice as big or disappear?",
    a: "Only if you season yourself first."
  },
  {
    q: "Why do we call them apartments if they’re all stuck together?",
    a: "Because ‘clumpments’ didn’t make it past marketing."
  },
  {
    q: "If nothing sticks to Teflon, how does Teflon stick to the pan?",
    a: "Dark kitchen magic. And probably glue."
  },
  {
    q: "Is the S or the C silent in ‘scent’?",
    a: "Both. The real sound is made by your brain imploding."
  },
  {
    q: "If Cinderella’s shoe fit perfectly, why did it fall off?",
    a: "Plot holes are more fashionable than glass slippers."
  },
  {
    q: "If time flies when you’re having fun, do pilots age faster?",
    a: "Yes. That’s why they wear sunglasses. To hide the centuries."
  },
  {
    q: "If you try to fail and succeed, which one did you do?",
    a: "You became a philosopher. Congrats."
  },
  {
    q: "Why is the word 'abbreviation' so long?",
    a: "To teach you irony. Very efficiently."
  },
  {
    q: "If life is unfair to everyone, is it actually fair?",
    a: "That’s a paradox, not a personality trait."
  },
  {
    q: "What if the Hokey Pokey really *is* what it’s all about?",
    a: "Then we have been spiritually complete since kindergarten."
  }
];

const smartQuestions = [
  {
    q: "Why do we hiccup?",
    a: "Your diaphragm spasms involuntarily. It’s the biological equivalent of your body yelling 'oops.'"
  },
  {
    q: "Why are veins blue if blood is red?",
    a: "Light reflects off your skin in a way that makes them appear blue. The blood is always red—your eyes are just drama queens."
  },
  {
    q: "What causes yawning?",
    a: "Possibly brain-cooling or a subconscious signal to other humans that you’re mentally checked out."
  },
  {
    q: "Do plants respond when we talk to them?",
    a: "Not emotionally, but they do respond to sound vibrations and tone. So yes, they’re judging you silently."
  },
  {
    q: "Why do onions make us cry?",
    a: "They release sulfur compounds that react with your eye's moisture to make acid. Basically, they weaponize sadness."
  }
];

function App() {
  const [mode, setMode] = useState("dumb");
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleNext = () => {
    const list = mode === "dumb" ? dumbQuestions : smartQuestions;
    const randomIndex = Math.floor(Math.random() * list.length);
    setIndex(randomIndex);
    setShowAnswer(false);
  };

  const currentQuestion =
    mode === "dumb" ? dumbQuestions[index] : smartQuestions[index];

  return (
    <div
      style={{
        backgroundImage: "url('/bgg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        color: "white",
        flexDirection: "column"
      }}
    >
      <div className="overlay">
        <h1 className="main-title">Brainrot💀</h1>

        <div style={{ marginBottom: "20px" }}>
          <button
            onClick={() => {
              setMode("dumb");
              setShowAnswer(false);
            }}
            className="cta-button"
            style={{
              backgroundColor: mode === "dumb" ? "#ffaa00" : "#ffcc00"
            }}
          >
            Utterly Dumb
          </button>
          <button
            onClick={() => {
              setMode("smart");
              setShowAnswer(false);
            }}
            className="cta-button"
            style={{
              marginLeft: "10px",
              backgroundColor: mode === "smart" ? "#ffaa00" : "#ffcc00"
            }}
          >
            Kinda Smart
          </button>
        </div>

        <p className="subtitle">{currentQuestion.q}</p>
        {showAnswer ? (
          <p
            className="subtitle"
            style={{
              marginTop: "10px",
              color: "#ddd",
              backgroundColor: "#00000088",
              padding: "10px",
              borderRadius: "6px"
            }}
          >
            {currentQuestion.a}
          </p>
        ) : (
          <button
            className="cta-button"
            onClick={() => setShowAnswer(true)}
            style={{ marginTop: "10px", backgroundColor: "#888" }}
          >
            Show Answer
          </button>
        )}

        <button
          className="cta-button"
          onClick={handleNext}
          style={{ marginTop: "30px" }}
        >
          Next Dumb
        </button>
      </div>
    </div>
  );
}

export default App;