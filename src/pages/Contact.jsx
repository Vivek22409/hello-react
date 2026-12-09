import FormPage from './FormPage.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { SITE } from '../site.js'

export default function Contact() {
  usePageTitle('Contact')
  return (
    <FormPage
      title={`Contact ${SITE.name}`}
      lead="An idea to share, a quote to correct, or a bug to report? This form is the way in."
      fields={[
        { id: 'name', label: 'What’s your name?' },
        { id: 'email', label: 'And your email address?', type: 'email' },
        { id: 'message', label: 'What would you like to say?', rows: 6 },
      ]}
      submitLabel="Send message"
      successText="Thank you, your message is on its way. We’ll reply within a few days."
    />
  )
}
