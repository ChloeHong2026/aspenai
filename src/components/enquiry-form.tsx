"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { enquiryEmail } from "@/content/site";
import type { Dictionary } from "@/i18n";

type Solution = { value: string; label: string };
type Copy = Dictionary["contact"];

function SolutionSelect({ copy, solutions, selected = "" }: { copy: Copy; solutions: Solution[]; selected?: string }) {
  return (
    <label className="form-field">
      <span>{copy.fields.solution} *</span>
      <select name="solution" defaultValue={selected} required>
        <option value="" disabled>{copy.choose}</option>
        {solutions.map(solution => <option key={solution.value} value={solution.value}>{solution.label}</option>)}
        <option value="undecided">{copy.undecided}</option>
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
  const [draft, setDraft] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const value = (field: string) => String(values.get(field) ?? "").trim();
    const solution = value("solution");
    const solutionLabel = solution === "undecided" ? copy.undecided : solutions.find(item => item.value === solution)?.label;
    if (!solutionLabel || !["name", "email", "company", "challenge"].every(value)) {
      setInvalid(true);
      return;
    }

    const { name, email, company, website, solution: interest, challenge } = copy.fields;
    const lines = [
      [name, value("name")],
      [email, value("email")],
      [company, value("company")],
      [website, value("website")],
      [interest, solutionLabel],
    ].filter(([, detail]) => detail).map(([label, detail]) => `${label}: ${detail}`);
    setDraft([...lines, "", `${challenge}:`, value("challenge")].join("\r\n"));
    setInvalid(false);
    setCopyStatus("");
  }

  function clearDraft() {
    setDraft("");
    setInvalid(false);
    setCopyStatus("");
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus(copy.draft.copied);
    } catch {
      setCopyStatus(copy.draft.copyError);
    }
  }

  const to = encodeURIComponent(enquiryEmail);
  const subject = encodeURIComponent(copy.draft.subject);
  const body = encodeURIComponent(draft);
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${body}`;
  const mailto = `mailto:${enquiryEmail}?subject=${subject}&body=${body}`;

  return (
    <form className="enquiry-form" method="post" onSubmit={prepareDraft} onChange={clearDraft} aria-describedby="enquiry-privacy">
      <p className="form-required">{copy.required}</p>
      <div className="enquiry-fields">
        <div className="form-grid">
          <label className="form-field"><span>{copy.fields.name} *</span><input name="name" autoComplete="name" maxLength={120} required /></label>
          <label className="form-field"><span>{copy.fields.email} *</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label className="form-field"><span>{copy.fields.company} *</span><input name="company" autoComplete="organization" maxLength={160} required /></label>
          <label className="form-field"><span>{copy.fields.website}</span><input name="website" autoComplete="url" type="url" maxLength={300} /></label>
        </div>
        <Suspense fallback={<SolutionSelect copy={copy} solutions={solutions} />}>
          <PreselectedSolution copy={copy} solutions={solutions} />
        </Suspense>
        <label className="form-field"><span>{copy.fields.challenge} *</span><textarea name="challenge" rows={5} maxLength={2000} required /></label>
      </div>
      {invalid && <p role="alert" className="form-error">{copy.invalid}</p>}
      <button className="button button--dark" type="submit">{copy.submit}</button>
      <p className="draft-status" role="status">{draft ? copy.draft.title : ""}</p>
      {draft && (
        <div className="enquiry-draft">
          <p>{copy.draft.instructions}</p>
          <p><strong>{copy.draft.recipient}</strong> {enquiryEmail}</p>
          <div className="actions">
            <a className="button button--gold" href={gmail} target="_blank" rel="noopener noreferrer">{copy.draft.gmail}</a>
            <a className="button button--dark" href={outlook} target="_blank" rel="noopener noreferrer">{copy.draft.outlook}</a>
            <a className="text-link" href={mailto}>{copy.draft.defaultApp}</a>
          </div>
          <label className="form-field">
            <span>{copy.draft.body}</span>
            <textarea rows={5} readOnly value={draft} />
          </label>
          <button className="text-link" type="button" onClick={copyDraft}>{copy.draft.copy}</button>
          <p className="draft-status" role="status">{copyStatus}</p>
        </div>
      )}
    </form>
  );
}
