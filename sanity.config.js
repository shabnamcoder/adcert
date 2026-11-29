'use client'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool } from 'sanity/presentation'
import { visionTool } from '@sanity/vision'
import { apiVersion, dataset, projectId } from './src/sanity/env'
import { schemaTypes, singletonTypes } from './src/sanity/schemaTypes'
import { structure } from './src/sanity/structure'
import { resolve } from './src/sanity/presentation'

const singletons = new Set(singletonTypes)

export default defineConfig({
  name: 'default',
  title: 'Advanced CERT Website',
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [
    presentationTool({
      title: 'Live Preview',
      resolve,
      previewUrl: {
        // Same site the Studio is served from
        initial: process.env.SANITY_STUDIO_PREVIEW_ORIGIN || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'),
        previewMode: { enable: '/api/draft-mode/enable' },
      },
    }),
    structureTool({ title: 'Content', structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
    // Hide singletons from "Create new document"
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.has(schemaType)),
  },
  document: {
    // Singletons can't be deleted or duplicated
    actions: (input, context) =>
      singletons.has(context.schemaType)
        ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
