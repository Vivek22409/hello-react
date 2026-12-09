import { useState } from 'react'
import Ornament from '../components/Ornament.jsx'

// Shared layout for the Contact and For-writers pages.
// Front-end only: submissions are not sent anywhere yet.
// Connect a form service (e.g. Formspree, Netlify Forms) in onSubmit.
export default function FormPage({ title, lead, fields, submitLabel, successText }) {
  const [done, setDone] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <>
      <section className="page-head">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </section>

      <Ornament />

      <section className="section">
        <div className="form-card">
          {done ? (
            <p className="form-success" role="status">
              {successText}
            </p>
          ) : (
            <form onSubmit={onSubmit}>
              {fields.map(({ id, label, type = 'text', required = true, rows }) => (
                <div className="field" key={id}>
                  <label htmlFor={id}>{label}</label>
                  {rows ? (
                    <textarea id={id} name={id} rows={rows} required={required} />
                  ) : (
                    <input id={id} name={id} type={type} required={required} />
                  )}
                </div>
              ))}
              <button type="submit" className="button">
                {submitLabel}
              </button>
              <p className="fine-print">This form is a demo and doesn’t send messages yet.</p>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
