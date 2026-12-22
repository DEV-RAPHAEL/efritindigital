import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from '../sanity/schemaTypes.js';

const SINGLETON_TYPES = new Set(['siteSettings', 'calculatorConfig']);

export default defineConfig({
  name: 'default',
  title: 'Efritin Digital CMS',
  projectId: 'jttowcg7',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
            S.listItem()
              .title('Pricing Calculator')
              .id('calculatorConfig')
              .child(
                S.document()
                  .schemaType('calculatorConfig')
                  .documentId('calculatorConfig')
              ),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (listItem) => !SINGLETON_TYPES.has(listItem.getId())
            )
          ])
    }),
    visionTool()
  ],
  schema: {
    types: schemaTypes
  }
});
