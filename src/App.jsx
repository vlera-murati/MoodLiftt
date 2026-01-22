import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const moods = [
  {
    title: "Good",
    prompt: "Write 3 things you liked about today.",
    reward: "🌟 Keep doing what makes you happy and stay positive!",
    image: "src/images/happy-person.avif",
    color: "#FDE68A",
  },
  {
    title: "Neutral",
    prompt: "Write one small thing that made you smile today.",
    reward: "💡 Even a small smile matters! Enjoy the little moments.",
    image: "src/images/neutral-person.avif",
    color: "#A5F3FC",
  },
  {
    title: "Nervous",
    prompt: "Write one thing you want to do to feel better right now.",
    reward: "🌱 Take a deep breath and focus on one simple positive thing you can do.",
    image: "src/images/image.png",
    color: "#FCA5A5",
  },
];

function useTypewriter(text, speed = 80) {
  const [value, setValue] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setValue(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return value;
}

function MoodCard({ title, image, color, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.05,
        y: -5,
        boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
      style={{ backgroundColor: color }}
      className="min-w-[250px] md:min-w-[280px] rounded-3xl overflow-hidden cursor-pointer relative"
    >
      <img src={image} alt={title} className="h-56 w-full object-cover md:h-64" />
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      <div className="p-5 text-center relative z-10">
        <h3 className="text-lg font-medium tracking-wide text-white">{title}</h3>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [step, setStep] = useState(0);
  const [selectedMood, setSelectedMood] = useState(null);
  const [text, setText] = useState("");
  const title = useTypewriter("How are you feeling today?");

  const showReward = () => {
    if (selectedMood) {
      alert(selectedMood.reward); 
      setStep(0);
      setSelectedMood(null);
      setText("");
    }
  };

  return (
    <div className="min-h-screen px-4 py-12 bg-neutral-50 text-neutral-900 flex flex-col items-center justify-start">
      <motion.div
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 90 }}
        className="text-center mb-10"
      >
        <h1 className="font-serif italic text-4xl md:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-3 text-neutral-600 text-lg md:text-xl">
          Click a card below to refresh your mind
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-wrap justify-center gap-6 py-6"
          >
            {moods.map((mood) => (
              <MoodCard
                key={mood.title}
                title={mood.title}
                image={mood.image}
                color={mood.color}
                onClick={() => {
                  setSelectedMood(mood);
                  setStep(1);
                  setText("");
                }}
              />
            ))}
          </motion.div>
        )}

        {step === 1 && selectedMood && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-xl rounded-3xl overflow-hidden bg-white shadow-lg w-full"
          >
            <img
              src={selectedMood.image}
              alt={selectedMood.title}
              className="w-full h-72 object-cover"
            />
            <div className="p-8">
              <p className="mb-6 text-xl italic">{selectedMood.prompt}</p>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={6}
                className="w-full p-4 rounded-2xl bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-300"
              />
              <motion.button
                disabled={!text.trim()}
                onClick={showReward}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 w-full py-3 rounded-2xl bg-neutral-900 text-white font-medium disabled:opacity-40"
              >
                See Reward
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
