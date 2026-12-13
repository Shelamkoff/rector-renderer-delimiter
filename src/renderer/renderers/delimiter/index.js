// @ts-check
import { delimiterDataSchema } from '@shelamkoff/rector-model/shared/blockSchemas/delimiter.js'
import { registerBundledRendererStyle } from '@shelamkoff/rector-model/renderer/bundledStyles.js'

const styles = registerBundledRendererStyle(new URL('./styles.css?no-inline', import.meta.url).href)

/**
 * Delimiter block renderer
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} _locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').DelimiterBlock>}
 */
export function createDelimiterRenderer(classPrefix, _locale) {
  return {
    type: 'delimiter',
    schema: delimiterDataSchema,
    styles: [styles],

    /**
     * @param {import('@shelamkoff/rector-model/shared/blockDataTypes.js').DelimiterBlock} _block
     * @param {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').InlineParser} _parseInline
     * @returns {HTMLElement}
     */
    render(_block, _parseInline, context = { ownerDocument: globalThis.document }) {
      const hr = context.ownerDocument.createElement('hr')
      hr.className = `${classPrefix}-delimiter`
      return hr
    },
  }
}
