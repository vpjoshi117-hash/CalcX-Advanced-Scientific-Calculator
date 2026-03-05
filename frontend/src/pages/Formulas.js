import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Formulas = ({ darkMode }) => {
  const [activeCategory, setActiveCategory] = useState("algebra");

  const formulas = {
    algebra: [
      {
        name: "Quadratic Formula",
        formula: "x = [-b ± √(b² - 4ac)] / 2a",
        description: "Solves quadratic equations in the form ax² + bx + c = 0",
        example: "For x² + 5x + 6 = 0: x = -2, -3",
      },
      {
        name: "Pythagorean Theorem",
        formula: "a² + b² = c²",
        description: "Relationship between sides of a right triangle",
        example: "For a=3, b=4: c = 5",
      },
      {
        name: "Area of Circle",
        formula: "A = πr²",
        description: "Area of a circle with radius r",
        example: "For r=5: A = 78.54",
      },
    ],
    trigonometry: [
      {
        name: "Sine Law",
        formula: "a/sin(A) = b/sin(B) = c/sin(C)",
        description: "Relationship between sides and angles in any triangle",
        example: "Used to find unknown sides or angles",
      },
      {
        name: "Cosine Law",
        formula: "c² = a² + b² - 2ab·cos(C)",
        description: "Generalization of Pythagorean theorem",
        example: "Find side c given sides a,b and angle C",
      },
      {
        name: "Sine Rule",
        formula: "sin(θ) = opposite/hypotenuse",
        description: "Basic sine relationship in right triangles",
        example: "sin(30°) = 0.5",
      },
    ],
    geometry: [
      {
        name: "Volume of Sphere",
        formula: "V = (4/3)πr³",
        description: "Volume of a sphere with radius r",
        example: "For r=3: V = 113.10",
      },
      {
        name: "Area of Triangle",
        formula: "A = ½ × base × height",
        description: "Area of a triangle",
        example: "For base=5, height=3: A = 7.5",
      },
    ],
    logarithms: [
      {
        name: "Product Rule",
        formula: "log_b(xy) = log_b(x) + log_b(y)",
        description: "Logarithm of a product equals sum of logarithms",
        example: "log(2×3) = log(2) + log(3)",
      },
      {
        name: "Quotient Rule",
        formula: "log_b(x/y) = log_b(x) - log_b(y)",
        description: "Logarithm of a quotient equals difference of logarithms",
        example: "log(8/2) = log(8) - log(2)",
      },
      {
        name: "Power Rule",
        formula: "log_b(xⁿ) = n·log_b(x)",
        description: "Logarithm of a power",
        example: "log(10²) = 2·log(10)",
      },
    ],
  };

  const categories = Object.keys(formulas);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="main-content"
      style={{ padding: "40px 20px" }}
    >
      {/* Heading */}
      <motion.h1
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        style={{
          textAlign: "center",
          marginBottom: "2.5rem",
          color: "#ff4d6d",
          fontSize: "2.7rem",
        }}
      >
        Mathematical Formulas
      </motion.h1>

      {/* Category Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          marginBottom: "3rem",
          flexWrap: "wrap",
        }}
      >
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "0.8rem 2rem",
              borderRadius: "30px",
              border: "2px solid #ff4d6d",
              background:
                activeCategory === cat ? "#ff4d6d" : "transparent",
              color:
                activeCategory === cat
                  ? "#fff"
                  : darkMode
                  ? "#fff"
                  : "#333",
              cursor: "pointer",
              fontSize: "1rem",
              textTransform: "capitalize",
              transition: "all 0.3s ease",
              fontWeight: "600",
            }}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Formulas Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
          }}
        >
          {formulas[activeCategory].map((formula, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 20px rgba(255,77,109,0.3)",
              }}
              style={{
                padding: "2rem",
                borderRadius: "20px",
                cursor: "pointer",
                background: darkMode
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(255,255,255,0.8)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.1)"
                  : "1px solid rgba(0,0,0,0.05)",
              }}
            >
              <h3
                style={{
                  color: "#ff4d6d",
                  marginBottom: "1rem",
                  fontSize: "1.5rem",
                }}
              >
                {formula.name}
              </h3>

              {/* 🔴 Fixed Formula Display */}
              <p
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  marginBottom: "1rem",
                  fontFamily: "monospace",
                  background: darkMode
                    ? "rgba(0,0,0,0.3)"
                    : "rgba(255,77,109,0.1)",
                  padding: "1rem",
                  borderRadius: "10px",
                  textAlign: "center",
                  color: darkMode ? "#fff" : "#ff4d6d",
                }}
              >
                {formula.formula}
              </p>

              <p
                style={{
                  marginBottom: "0.5rem",
                  color: darkMode ? "#ccc" : "#444",
                  lineHeight: "1.6",
                }}
              >
                {formula.description}
              </p>

              <p
                style={{
                  color: "#ff4d6d",
                  fontSize: "0.9rem",
                  marginTop: "1rem",
                  padding: "0.5rem",
                  background: darkMode
                    ? "rgba(255,77,109,0.1)"
                    : "rgba(255,77,109,0.05)",
                  borderRadius: "5px",
                }}
              >
                📝 Example: {formula.example}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default Formulas;