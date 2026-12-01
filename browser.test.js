import { expect, test } from 'vitest'
import { page } from 'vitest/browser'
test('browser mode starts', () => expect(typeof page.getByText).toBe('function'))
