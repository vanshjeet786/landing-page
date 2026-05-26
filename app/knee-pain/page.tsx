import React from 'react';
import ConceptLayout from '../../components/ConceptLayout'
import { content } from '../content'

export default async function KneePain({ searchParams }: { searchParams: Promise<{ concept?: string }> }) {
  const concept = parseInt((await searchParams)?.concept || '1')
  return <ConceptLayout content={content.knee} concept={concept} pageType="injury" />
}
