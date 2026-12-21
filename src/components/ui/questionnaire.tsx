import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Answers = Record<string, string>;
type Question = { id: string; title: string; description?: string; choices?: { value: string; label: string; description?: string }[]; optional?: boolean };
type QuestionnaireProps = {
  questions: Question[];
  onComplete: (answers: Answers) => void;
  initialAnswers?: Answers;
  className?: string;
};
function Questionnaire({ questions, onComplete, initialAnswers = {}, className }: QuestionnaireProps) {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Answers>(initialAnswers);
  const [error, setError] = React.useState("");
  const question = questions[step];
  if (!question) return <p className="text-sm text-muted-foreground">Aucune question disponible.</p>;
  function advance(skip = false) {
    if (!question) return;
    if (!skip && !question.optional && !answers[question.id]?.trim()) {
      setError("Veuillez répondre à cette question.");
      return;
    }
    setError("");
    const next = { ...answers };
    if (skip) delete next[question.id];
    setAnswers(next);
    if (step === questions.length - 1) onComplete(next);
    else setStep(step + 1);
  }
  const change = (value: string) => { setAnswers((old) => ({ ...old, [question.id]: value })); setError(""); };
  return <div data-slot="questionnaire" className={cn("flex w-full flex-col gap-4", className)}>
    <p data-slot="questionnaire-progress" className="text-xs font-medium text-muted-foreground">Question {step + 1} sur {questions.length}</p>
    <fieldset className="min-w-0 space-y-3">
      <legend className="font-display text-lg font-semibold">{question.title}</legend>
      {question.description && <p className="text-sm text-muted-foreground">{question.description}</p>}
      {question.choices ? <div className="grid gap-2">
        {question.choices.map((choice) => <label key={choice.value} className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3">
          <input type="radio" name={question.id} value={choice.value} checked={answers[question.id] === choice.value} onChange={() => change(choice.value)} className="mt-1 accent-primary" />
          <span className="text-sm">{choice.label}{choice.description && <span className="mt-1 block text-muted-foreground">{choice.description}</span>}</span>
        </label>)}
      </div> : <textarea aria-label={question.title} value={answers[question.id] ?? ""} onChange={(event) => change(event.target.value)}
        className="min-h-24 w-full rounded-lg border border-input bg-background p-3 text-sm" />}
    </fieldset>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <div className="flex flex-wrap justify-end gap-2">
      {step > 0 && <Button type="button" variant="outline" onClick={() => { setError(""); setStep(step - 1); }}>Précédent</Button>}
      {question.optional && <Button type="button" variant="ghost" onClick={() => advance(true)}>Ignorer</Button>}
      <Button type="button" onClick={() => advance()}>{step === questions.length - 1 ? "Terminer" : "Suivant"}</Button>
    </div>
  </div>;
}
export { Questionnaire };
export type { QuestionnaireProps, Question, Answers };