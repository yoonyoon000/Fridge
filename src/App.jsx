import { useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProblemSection from './components/ProblemSection.jsx';
import IngredientForm from './components/IngredientForm.jsx';
import FridgeList from './components/FridgeList.jsx';
import Dashboard from './components/Dashboard.jsx';
import RecipeRecommendation from './components/RecipeRecommendation.jsx';
import AlertPreview from './components/AlertPreview.jsx';
import InterviewSection from './components/InterviewSection.jsx';
import Footer from './components/Footer.jsx';
import { defaultIngredients } from './data.js';

const STORAGE_KEY = 'transparent-fridge-ingredients';

function loadIngredients() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultIngredients;
  } catch {
    return defaultIngredients;
  }
}

export default function App() {
  const [ingredients, setIngredients] = useState(loadIngredients);
  const formRef = useRef(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ingredients));
  }, [ingredients]);

  const sortedIngredients = useMemo(
    () => [...ingredients].sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate)),
    [ingredients]
  );

  const handleAddIngredient = (ingredient) => {
    setIngredients((current) => [
      {
        ...ingredient,
        id: `${Date.now()}-${ingredient.name}`
      },
      ...current
    ]);
  };

  const handleDeleteIngredient = (id) => {
    setIngredients((current) => current.filter((ingredient) => ingredient.id !== id));
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-ice-50 via-white to-mint-50 text-slate-900">
      <Header onAddClick={scrollToForm} />
      <main>
        <Hero onAddClick={scrollToForm} />
        <ProblemSection />
        <section
          ref={formRef}
          id="ingredient-form"
          className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-14 md:grid-cols-[0.9fr_1.1fr] md:px-8"
        >
          <IngredientForm onAddIngredient={handleAddIngredient} />
          <FridgeList ingredients={sortedIngredients} onDeleteIngredient={handleDeleteIngredient} />
        </section>
        <Dashboard ingredients={ingredients} />
        <RecipeRecommendation ingredients={ingredients} />
        <AlertPreview />
        <InterviewSection />
      </main>
      <Footer />
    </div>
  );
}
