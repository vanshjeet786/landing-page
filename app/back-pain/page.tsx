import React from 'react';
import ConceptLayout from '../../components/ConceptLayout'
import { content } from '../content'

export default async function BackSpine({ searchParams }: { searchParams: Promise<{ concept?: string }> }) {
  // Set concept to a dark theme by default, e.g. 2
  const concept = parseInt((await searchParams)?.concept || '2')
  return <ConceptLayout content={content.back} concept={concept} pageType="injury" />
}
