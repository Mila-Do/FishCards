import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import ProposalCard from "@/components/generator/ProposalCard";
import type { ProposalState } from "@/components/generator/types";

const DEMO_TEXT = `Fotosynteza to proces biochemiczny zachodzący w chloroplastach roślin,
w którym energia świetlna jest przekształcana w energię chemiczną.
Chlorofil pochłania światło głównie w zakresie czerwonym i niebieskim.
Produktami fotosyntezy są glukoza (C6H12O6) oraz tlen (O2).
Proces przebiega w dwóch etapach: reakcjach świetlnych (faza jasna)
oraz cyklu Calvina (faza ciemna).`;

const MOCK_PROPOSALS: ProposalState[] = [
  {
    id: "demo-1",
    front: "Co to jest fotosynteza?",
    back: "Proces biochemiczny w chloroplastach, w którym energia świetlna jest przekształcana w energię chemiczną.",
    source: "ai",
    status: "pending",
    isEdited: false,
    originalFront: "Co to jest fotosynteza?",
    originalBack:
      "Proces biochemiczny w chloroplastach, w którym energia świetlna jest przekształcana w energię chemiczną.",
    validationErrors: {},
  },
  {
    id: "demo-2",
    front: "Jakie są produkty fotosyntezy?",
    back: "Glukoza (C6H12O6) i tlen (O2).",
    source: "ai",
    status: "pending",
    isEdited: false,
    originalFront: "Jakie są produkty fotosyntezy?",
    originalBack: "Glukoza (C6H12O6) i tlen (O2).",
    validationErrors: {},
  },
  {
    id: "demo-3",
    front: "Gdzie zachodzi fotosynteza?",
    back: "W chloroplastach roślin, gdzie znajduje się chlorofil pochłaniający światło czerwone i niebieskie.",
    source: "ai",
    status: "pending",
    isEdited: false,
    originalFront: "Gdzie zachodzi fotosynteza?",
    originalBack: "W chloroplastach roślin, gdzie znajduje się chlorofil pochłaniający światło czerwone i niebieskie.",
    validationErrors: {},
  },
  {
    id: "demo-4",
    front: "Jakie dwa etapy ma fotosynteza?",
    back: "Faza jasna (reakcje świetlne) i faza ciemna (cykl Calvina).",
    source: "ai",
    status: "pending",
    isEdited: false,
    originalFront: "Jakie dwa etapy ma fotosynteza?",
    originalBack: "Faza jasna (reakcje świetlne) i faza ciemna (cykl Calvina).",
    validationErrors: {},
  },
];

type DemoState = "idle" | "loading" | "results";

export default function MockGeneratorDemo() {
  const [state, setState] = useState<DemoState>("idle");
  const [proposals, setProposals] = useState<ProposalState[]>(MOCK_PROPOSALS);

  const acceptedCount = proposals.filter((p) => p.status === "accepted").length;

  const handleGenerate = () => {
    setState("loading");
    setProposals(MOCK_PROPOSALS.map((p) => ({ ...p, status: "pending" })));
    setTimeout(() => setState("results"), 2000);
  };

  const updateProposal = (id: string, updates: Partial<ProposalState>) => {
    setProposals((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Demo banner */}
      <div className="bg-amber-500/15 border-b border-amber-500/30 text-amber-700 dark:text-amber-400 text-sm text-center py-2 px-4">
        🎭 Tryb demo — dane nie są zapisywane, fiszki są przykładowe
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Wypróbuj generator fiszek</h1>
          <p className="text-muted-foreground">Kliknij &quot;Generuj z AI&quot; i sprawdź jak działa FishCards</p>
        </div>

        {/* Text input section */}
        <Card className="mb-6">
          <CardContent className="pt-6 space-y-4">
            <p className="text-sm font-medium text-foreground">Przykładowy tekst źródłowy</p>
            <div className="p-3 rounded-md bg-muted/40 border text-sm text-foreground/80 whitespace-pre-line min-h-[120px] font-mono leading-relaxed select-none">
              {DEMO_TEXT}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{DEMO_TEXT.length} znaków</span>
              <Button onClick={handleGenerate} disabled={state === "loading" || state === "results"}>
                {state === "loading" ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                    Generuję fiszki…
                  </span>
                ) : (
                  "✨ Generuj z AI"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Loading skeleton */}
        {state === "loading" && (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-40 rounded-xl bg-muted/50 animate-pulse" />
            ))}
          </div>
        )}

        {/* Results */}
        {state === "results" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-foreground">Propozycje fiszek</h2>
              <span className="text-sm text-muted-foreground">
                {acceptedCount}/{proposals.length} zaakceptowanych
              </span>
            </div>

            {proposals.map((proposal) => (
              <ProposalCard
                key={proposal.id}
                proposal={proposal}
                onAccept={() => updateProposal(proposal.id, { status: "accepted" })}
                onEdit={() => updateProposal(proposal.id, { status: "editing" })}
                onReject={() => updateProposal(proposal.id, { status: "rejected" })}
                onSave={(front, back) =>
                  updateProposal(proposal.id, {
                    front,
                    back,
                    status: "accepted",
                    isEdited: true,
                    source: "mixed",
                  })
                }
              />
            ))}

            <div className="flex justify-end pt-2">
              <a
                href="/auth/register"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-8 transition-colors"
              >
                Zarejestruj się i zacznij się uczyć →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
