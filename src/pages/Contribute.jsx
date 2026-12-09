import FormPage from './FormPage.jsx'
import { usePageTitle } from '../usePageTitle.js'

export default function Contribute() {
  usePageTitle('For writers')
  return (
    <FormPage
      title="For writers & readers"
      lead="Found a line that stayed with you? Send it in with its author and source, and we’ll consider it for the collection."
      fields={[
        { id: 'quote', label: 'The quote', rows: 4 },
        { id: 'author', label: 'Who wrote or said it?' },
        { id: 'source', label: 'Where is it from? (book, talk, letter…)' },
        { id: 'email', label: 'Your email, so we can credit you', type: 'email', required: false },
      ]}
      submitLabel="Suggest quote"
      successText="Thank you! We read every suggestion and will be in touch if it’s added."
    />
  )
}
