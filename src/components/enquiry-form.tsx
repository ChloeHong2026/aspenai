"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n";

type Solution = { value: string; label: string };
type Copy = Dictionary["contact"];

function SolutionSelect({ copy, solutions, selected = "" }: { copy: Copy; solutions: Solution[]; selected?: string }) {
  return (
    <label className="form-field">
      <span>{copy.fields.solution}</span>
      <select name="solution" defaultValue={selected}>
        <option value="">{copy.choose}</option>
        {solutions.map(solution => <option key={solution.value} value={solution.value}>{solution.label}</option>)}
      </select>
    </label>
  );
}

function PreselectedSolution({ copy, solutions }: { copy: Copy; solutions: Solution[] }) {
  const query = useSearchParams().get("solution");
  const selected = solutions.find(solution => solution.value === query)?.value ?? "";
  return <SolutionSelect key={selected} copy={copy} solutions={solutions} selected={selected} />;
}

export default function EnquiryForm({ copy, solutions }: { copy: Copy; solutions: Solution[] }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const [result, setResult] = useState<"idle" | "error" | "success">("idle");

  function validatePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const hasText = (name: string) => Boolean(String(values.get(name) ?? "").trim());
    if (!["name", "company", "challenge"].every(hasText)) {
      setResult("error");
      return;
    }
    form.reset();
    setResult("success");
  }

  if (result === "success") {
    return (
      <div className="enquiry-form">
        <p className="form-success" role="status">{copy.success}</p>
        <button className="button button--dark" type="button" onClick={() => setResult("idle")}>{copy.reset}</button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" method="post" onSubmit={validatePreview}>
      <p className="form-required">{copy.required}</p>
      <div className="form-grid">
        <label className="form-field"><span>{copy.fields.name} *</span><input name="name" autoComplete="name" maxLength={120} required /></label>
        <label className="form-field"><span>{copy.fields.email} *</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        <label className="form-field"><span>{copy.fields.company} *</span><input name="company" autoComplete="organization" maxLength={160} required /></label>
        <Suspense fallback={<SolutionSelect copy={copy} solutions={solutions} />}>
          <PreselectedSolution copy={copy} solutions={solutions} />
        </Suspense>
      </div>
      <label className="form-field"><span>{copy.fields.challenge} *</span><textarea name="challenge" rows={5} maxLength={2000} required /></label>
      <details className="form-options">
        <summary>{copy.more}</summary>
        <div className="form-grid">
          <label className="form-field"><span>{copy.fields.website}</span><input name="website" autoComplete="url" type="url" maxLength={300} /></label>
          <label className="form-field"><span>{copy.fields.industry}</span><input name="industry" maxLength={120} /></label>
          <label className="form-field"><span>{copy.fields.team}</span><input name="team" type="number" min="1" max="1000000" /></label>
          <label className="form-field"><span>{copy.fields.tools}</span><input name="tools" maxLength={350} /></label>
        </div>
        <label className="form-field"><span>{copy.fields.outcome}</span><textarea name="outcome" rows={3} maxLength={1200} /></label>
      </details>
      <label className="form-consent"><input type="checkbox" name="consent" required /><span>{copy.consent} *</span></label>
      {result === "error" && <p role="alert" className="form-error">{copy.invalid}</p>}
      <button className="button button--dark" type="submit" disabled={!ready}>{copy.submit}</button>
    </form>
  );
}
