import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "../../test-utils";
import React from "react";
import MockGeneratorDemo from "@/components/demo/MockGeneratorDemo";

describe("MockGeneratorDemo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("stan idle (początkowy)", () => {
    it("renderuje baner demo", () => {
      render(<MockGeneratorDemo />);
      expect(screen.getByText(/tryb demo/i)).toBeInTheDocument();
    });

    it("renderuje nagłówek i opis", () => {
      render(<MockGeneratorDemo />);
      expect(screen.getByRole("heading", { name: /wypróbuj generator fiszek/i })).toBeInTheDocument();
      expect(screen.getByText(/kliknij.*generuj z ai/i)).toBeInTheDocument();
    });

    it("renderuje przykładowy tekst źródłowy", () => {
      render(<MockGeneratorDemo />);
      expect(screen.getByText(/fotosynteza/i)).toBeInTheDocument();
    });

    it("renderuje aktywny przycisk generowania", () => {
      render(<MockGeneratorDemo />);
      const btn = screen.getByRole("button", { name: /generuj z ai/i });
      expect(btn).toBeInTheDocument();
      expect(btn).not.toBeDisabled();
    });

    it("nie renderuje propozycji fiszek", () => {
      render(<MockGeneratorDemo />);
      expect(screen.queryByText(/propozycje fiszek/i)).not.toBeInTheDocument();
    });
  });

  describe("stan loading", () => {
    it("dezaktywuje przycisk po kliknięciu", () => {
      render(<MockGeneratorDemo />);
      fireEvent.click(screen.getByRole("button", { name: /generuj z ai/i }));
      expect(screen.getByRole("button", { name: /generuję fiszki/i })).toBeDisabled();
    });

    it("pokazuje tekst ładowania na przycisku", () => {
      render(<MockGeneratorDemo />);
      fireEvent.click(screen.getByRole("button", { name: /generuj z ai/i }));
      expect(screen.getByText(/generuję fiszki/i)).toBeInTheDocument();
    });

    it("renderuje 4 skeleton placeholdery", () => {
      render(<MockGeneratorDemo />);
      fireEvent.click(screen.getByRole("button", { name: /generuj z ai/i }));
      expect(document.querySelectorAll(".animate-pulse")).toHaveLength(4);
    });
  });

  describe("stan results (po załadowaniu)", () => {
    const renderAndGenerate = () => {
      render(<MockGeneratorDemo />);
      fireEvent.click(screen.getByRole("button", { name: /generuj z ai/i }));
      act(() => vi.advanceTimersByTime(2000));
    };

    it("pokazuje sekcję propozycji fiszek", () => {
      renderAndGenerate();
      expect(screen.getByText(/propozycje fiszek/i)).toBeInTheDocument();
    });

    it("renderuje 4 propozycje fiszek", () => {
      renderAndGenerate();
      expect(screen.getAllByRole("button", { name: /akceptuj/i })).toHaveLength(4);
    });

    it("pokazuje licznik zaakceptowanych (0/4 na start)", () => {
      renderAndGenerate();
      expect(screen.getByText(/0\/4 zaakceptowanych/i)).toBeInTheDocument();
    });

    it("ukrywa skeletony po załadowaniu", () => {
      renderAndGenerate();
      expect(document.querySelectorAll(".animate-pulse")).toHaveLength(0);
    });

    it("renderuje link CTA do rejestracji", () => {
      renderAndGenerate();
      const link = screen.getByRole("link", { name: /zarejestruj się i zacznij się uczyć/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "/auth/register");
    });
  });

  describe("interakcje z fiszkami", () => {
    const renderAndGenerate = () => {
      render(<MockGeneratorDemo />);
      fireEvent.click(screen.getByRole("button", { name: /generuj z ai/i }));
      act(() => vi.advanceTimersByTime(2000));
    };

    it("akceptowanie fiszki aktualizuje licznik do 1/4", () => {
      renderAndGenerate();
      fireEvent.click(screen.getAllByRole("button", { name: /akceptuj/i })[0]);
      expect(screen.getByText(/1\/4 zaakceptowanych/i)).toBeInTheDocument();
    });

    it("akceptowanie dwóch fiszek daje licznik 2/4", () => {
      renderAndGenerate();
      const acceptButtons = screen.getAllByRole("button", { name: /akceptuj/i });
      fireEvent.click(acceptButtons[0]);
      fireEvent.click(acceptButtons[1]);
      expect(screen.getByText(/2\/4 zaakceptowanych/i)).toBeInTheDocument();
    });

    it("odrzucenie fiszki nie zmienia licznika zaakceptowanych", () => {
      renderAndGenerate();
      fireEvent.click(screen.getAllByRole("button", { name: /odrzuć/i })[0]);
      expect(screen.getByText(/0\/4 zaakceptowanych/i)).toBeInTheDocument();
    });
  });
});
