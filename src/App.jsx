import React, { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function App() {
  useEffect(() => {
    confetti({
      particleCount: 200,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #f9d423 0%, #ff4e50 100%)"
    }}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 10 }}
        style={{
          padding: "3rem 4rem",
          background: "rgba(255,255,255,0.9)",
          borderRadius: "32px",
          boxShadow: "0 6px 24px rgba(0,0,0,0.15)",
          textAlign: "center"
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: "3rem",
            margin: 0,
            color: "#ff4e50",
            fontWeight: "bold"
          }}
        >
          Feliz Aniversário! 🎉
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{
            fontSize: "1.3rem",
            marginTop: "1.5rem",
            color: "#a23e48"
          }}
        >
          Muitas felicidades, saúde, amor e conquistas! <br />
          Aproveite muito o seu dia especial. 🥳
        </motion.p>
      </motion.div>
    </div>
  );
}