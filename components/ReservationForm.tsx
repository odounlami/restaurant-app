"use client";

import React, { useState } from "react";
import { Button } from "./Button";
import { SectionTitle } from "./SectionTitle";

export const ReservationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Réservation:", formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      message: "",
    });
    setSubmitted(false);
  };

  // Génération dynamique des horaires
  const timeOptions = [
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
  ];

  return (
    <section id="reservation" className="py-24 bg-creme">
      <div className="container mx-auto px-6">
        <SectionTitle
          title="Réservation"
          subtitle="Réservez votre table pour une expérience inoubliable"
        />

        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          {submitted ? (
            <div className="text-center py-12" aria-live="polite">
              <div className="text-6xl mb-4">✓</div>
              <h3 className="font-heading text-2xl text-text mb-2">
                Réservation confirmée !
              </h3>
              <p className="font-body text-text/70 mb-6">
                Nous avons bien reçu votre demande. Un email de confirmation
                vous sera envoyé.
              </p>
              <Button onClick={resetForm} size="md">
                Réserver à nouveau
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-sm text-text/70 mb-2 block">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    aria-required="true"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:outline-none font-body"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label className="font-body text-sm text-text/70 mb-2 block">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    aria-required="true"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:outline-none font-body"
                    placeholder="jean.dupont@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-sm text-text/70 mb-2 block">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    aria-required="true"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:outline-none font-body"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>

                <div>
                  <label className="font-body text-sm text-text/70 mb-2 block">
                    Nombre de personnes *
                  </label>
                  <select
                    name="guests"
                    required
                    aria-required="true"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:outline-none font-body"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "personne" : "personnes"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-sm text-text/70 mb-2 block">
                    Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    aria-required="true"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]} // empêche les dates passées
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:outline-none font-body"
                  />
                </div>

                <div>
                  <label className="font-body text-sm text-text/70 mb-2 block">
                    Heure *
                  </label>
                  <select
                    name="time"
                    required
                    aria-required="true"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:outline-none font-body"
                  >
                    <option value="">Sélectionner...</option>
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-body text-sm text-text/70 mb-2 block">
                  Message (optionnel)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:outline-none font-body resize-none"
                  placeholder="Allergie, occasion spéciale..."
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                aria-label="Confirmer la réservation"
              >
                Confirmer la réservation
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
