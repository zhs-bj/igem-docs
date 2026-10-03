import { describe, expect, it } from 'vitest'
import { getGardenPageConfig, pageGardenManifest } from '../pageGardenManifest'

const pages = [
  'alternative-platform', 'attributions', 'collaborations', 'communication', 'contribution',
  'description', 'design', 'education', 'engineering', 'entrepreneurship', 'experiments',
  'hardware', 'heritage', 'human-practices', 'implementation', 'improve', 'inclusivity',
  'measurement', 'model', 'notebook', 'part-collection', 'parts', 'plant', 'presentation-video',
  'promotion-video', 'proof-of-concept', 'results', 'safety', 'software', 'sustainable', 'team',
]

describe('pageGardenManifest', () => {
  it('gives every content page unique art direction', () => {
    expect(Object.keys(pageGardenManifest).sort()).toEqual(pages.sort())
    const signatures = Object.values(pageGardenManifest).map(page =>
      [page.location, page.heroMotif, page.middleInteraction, page.exitMotif].join('|'),
    )
    expect(new Set(signatures).size).toBe(pages.length)
  })

  it('normalizes VitePress paths', () => {
    expect(getGardenPageConfig('/fudan/engineering/').key).toBe('engineering')
  })
})
