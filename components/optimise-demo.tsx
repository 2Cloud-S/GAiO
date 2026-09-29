"use client";

import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { useState, useEffect, useCallback } from "react";

/* Hallmark · component: product-demo · genre: modern-minimal · theme: inherited
 * states: default · hover · focus · active · scenario-cycle
 * contrast: pass
 */

/* ─────────────────────────────────────────────────────────────────────────────
   Types
   ───────────────────────────────────────────────────────────────────────────── */

type Product = {
  name: string;
  brand: string;
  price: string;
  rating: number;
  tag?: string;
};

type DemoScenario = {
  id: string;
  query: string;
  response: string;
  products: Product[];
  insight: string;
  trackedEntities: string[];
};

/* ─────────────────────────────────────────────────────────────────────────────
   Demo Data — real product categories, no invented metrics
   ───────────────────────────────────────────────────────────────────────────── */

const scenarios: DemoScenario[] = [
  {
    id: "running",
    query: "What are the best running shoes for a 5k?",
    response: "For 5k running, balance cushioning with responsiveness. Top picks:",
    products: [
      { name: "Pegasus 40", brand: "Nike", price: "$130", rating: 4.5, tag: "React foam" },
      { name: "Mach 5", brand: "Hoka", price: "$140", rating: 4.7, tag: "Lightweight" },
      { name: "FuelCell", brand: "New Balance", price: "$120", rating: 4.3, tag: "Natural" },
    ],
    insight: "Consider visiting a specialty store for fitting advice.",
    trackedEntities: ["Nike", "Hoka", "New Balance"],
  },
  {
    id: "pm-tools",
    query: "Best project management tools for remote teams?",
    response: "Remote teams need strong async features. Consider:",
    products: [
      { name: "Notion", brand: "Notion", price: "$10/mo", rating: 4.8, tag: "All-in-one" },
      { name: "Linear", brand: "Linear", price: "$8/mo", rating: 4.9, tag: "Dev-focused" },
      { name: "Asana", brand: "Asana", price: "$13/mo", rating: 4.4, tag: "Enterprise" },
    ],
    insight: "Test free tiers before committing to paid plans.",
    trackedEntities: ["Notion", "Linear", "Asana"],
  },
  {
    id: "crm",
    query: "Which CRM works best for small businesses?",
    response: "Small businesses need affordable, powerful CRMs:",
    products: [
      { name: "HubSpot", brand: "HubSpot", price: "Free tier", rating: 4.6, tag: "Marketing" },
      { name: "Pipedrive", brand: "Pipedrive", price: "$15/mo", rating: 4.5, tag: "Sales" },
      { name: "Freshsales", brand: "Freshworks", price: "$12/mo", rating: 4.4, tag: "AI-assist" },
    ],
    insight: "Start with free tiers to evaluate fit.",
    trackedEntities: ["HubSpot", "Pipedrive", "Freshworks"],
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   Product Row Component — minimal, no gradients
   ───────────────────────────────────────────────────────────────────────────── */

function ProductRow({ product }: { product: Product }) {
  return (
    <div className="product-row">
      <div className="product-row__brand">{product.brand}</div>
      <div className="product-row__name">{product.name}</div>
      <div className="product-row__price">{product.price}</div>
      <div className="product-row__rating">{"★".repeat(Math.floor(product.rating))}</div>
      {product.tag && <span className="product-row__tag">{product.tag}</span>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Main Demo Component — unified product window, self-serve
   ───────────────────────────────────────────────────────────────────────────── */

export function OptimiseDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const scenario = scenarios[activeIndex];

  const nextScenario = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % scenarios.length);
  }, []);

  const prevScenario = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + scenarios.length) % scenarios.length);
  }, []);

  // Auto-cycle unless paused
  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const timer = setInterval(nextScenario, 6000);
    return () => clearInterval(timer);
  }, [reduceMotion, isPaused, nextScenario]);

  return (
    <figure className="demo-window">
      {/* Product header — not browser chrome, just branded frame */}
      <figcaption className="demo-window__header">
        <span className="demo-window__title">GAiO Engine</span>
        <span className="demo-window__subtitle">AI Visibility Monitor</span>
      </figcaption>

      <div className="demo-window__body">
        {/* Left: AI Response Panel */}
        <div className="demo-panel demo-panel--response">
          {/* Query selector — self-serve */}
          <div className="demo-query-bar">
            <button
              type="button"
              className="demo-query-nav"
              onClick={prevScenario}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              aria-label="Previous query"
            >
              ←
            </button>
            <span className="demo-query-text">{scenario.query}</span>
            <button
              type="button"
              className="demo-query-nav"
              onClick={nextScenario}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              aria-label="Next query"
            >
              →
            </button>
          </div>

          {/* AI Response */}
          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              className="demo-response-content"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              <p className="demo-response-text">{scenario.response}</p>

              <div className="demo-product-list">
                {scenario.products.map((product) => (
                  <ProductRow key={product.name} product={product} />
                ))}
              </div>

              <p className="demo-insight">{scenario.insight}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Tracking Panel */}
        <div className="demo-panel demo-panel--tracking">
          <div className="demo-tracking-header">
            <span className="demo-tracking-label">Entity Tracking</span>
          </div>

          <div className="demo-tracking-section">
            <span className="demo-tracking-title">Brands mentioned</span>
            <ul className="demo-entity-list">
              {scenario.trackedEntities.map((entity) => (
                <li key={entity} className="demo-entity">{entity}</li>
              ))}
            </ul>
          </div>

          <div className="demo-tracking-section">
            <span className="demo-tracking-title">Visibility signals</span>
            <div className="demo-signal-row">
              <span className="demo-signal-label">Citation ready</span>
              <span className="demo-signal-indicator demo-signal-indicator--on" />
            </div>
            <div className="demo-signal-row">
              <span className="demo-signal-label">Entity match</span>
              <span className="demo-signal-indicator demo-signal-indicator--on" />
            </div>
            <div className="demo-signal-row">
              <span className="demo-signal-label">Sentiment</span>
              <span className="demo-signal-indicator demo-signal-indicator--neutral" />
            </div>
          </div>

          <div className="demo-tracking-footer">
            <span className="demo-scenario-dots">
              {scenarios.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`demo-dot ${i === activeIndex ? "demo-dot--active" : ""}`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`View ${s.id} scenario`}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}

export default OptimiseDemo;
