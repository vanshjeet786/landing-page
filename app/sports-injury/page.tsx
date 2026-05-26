import React from 'react';
import ConceptLayout from '../../components/ConceptLayout'
import { content } from '../content'

export default async function SportsInjury({ searchParams }: { searchParams: Promise<{ concept?: string }> }) {
  // Set concept to a dark theme by default, e.g. 4
  const concept = parseInt((await searchParams)?.concept || '4')
  return <ConceptLayout content={content.sports} concept={concept} pageType="injury" />
}
