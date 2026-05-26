import ConceptLayout from '../../components/ConceptLayout'
import { content } from '../content'

export default function BackSpine({ searchParams }: { searchParams: { concept?: string } }) {
  // Set concept to a dark theme by default, e.g. 2
  const concept = parseInt(searchParams?.concept || '2')
  return <ConceptLayout content={content.back} concept={concept} pageType="injury" />
}
