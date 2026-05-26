import ConceptLayout from '../../components/ConceptLayout'
import { content } from '../content'

export default function SportsInjury({ searchParams }: { searchParams: { concept?: string } }) {
  // Set concept to a dark theme by default, e.g. 4
  const concept = parseInt(searchParams?.concept || '4')
  return <ConceptLayout content={content.sports} concept={concept} pageType="injury" />
}
