import { expect } from 'vitest'
import { isBrowser, isV8Provider, runVitest, test } from '../utils'

test('errors point to correct location', async () => {
  const { stderr } = await runVitest({
    include: ['fixtures/test/error-location.test.ts'],
    coverage: { reporter: 'json' },
  }, { throwOnError: false })

  // Errors should point to somewhat correct location at `function throws()` - not at the end of the file
  if (isBrowser() && isV8Provider()) {
    expect(stderr).toMatchInlineSnapshot(`
      "
      ⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

       FAIL  |chromium| fixtures/test/error-location.test.ts > throws error
      Error: Expected error

      Failure screenshot:
        - fixtures/test/__screenshots__/error-location.test.ts/throws-error-1.png

       ❯ throws fixtures/src/throws-error.ts:29:11
           27|    */
           28|    function throws() {
           29|      throw new Error("Expected error")
             |           ^
           30|    }
           31|   /**
       ❯ throwsError fixtures/src/throws-error.ts:34:3
       ❯ fixtures/test/error-location.test.ts:5:2

      ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

      "
    `)
  }
  else if (isBrowser()) {
    expect(stderr).toMatchInlineSnapshot(`
      "
      ⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

       FAIL  |chromium| fixtures/test/error-location.test.ts > throws error
      Error: Expected error

      Failure screenshot:
        - fixtures/test/__screenshots__/error-location.test.ts/throws-error-1.png

       ❯ throws fixtures/src/throws-error.ts:28:12
           26|    * Some padding
           27|    */
           28|    function throws() {
             |            ^
           29|      throw new Error("Expected error")
           30|    }
       ❯ throwsError fixtures/src/throws-error.ts:265:3
       ❯ fixtures/test/error-location.test.ts:5:2

      ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

      "
    `)
  }
  else if (isV8Provider()) {
    expect(stderr).toMatchInlineSnapshot(`
      "
      ⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

       FAIL  fixtures/test/error-location.test.ts > throws error
      Error: Expected error
       ❯ throws fixtures/src/throws-error.ts:29:12
           27|    */
           28|    function throws() {
           29|      throw new Error("Expected error")
             |            ^
           30|    }
           31|   /**
       ❯ throwsError fixtures/src/throws-error.ts:34:4
       ❯ fixtures/test/error-location.test.ts:5:3

      ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

      "
    `)
  }
  else {
    expect(stderr).toMatchInlineSnapshot(`
      "
      ⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

       FAIL  fixtures/test/error-location.test.ts > throws error
      Error: Expected error
       ❯ throws fixtures/src/throws-error.ts:28:4
           26|    * Some padding
           27|    */
           28|    function throws() {
             |    ^
           29|      throw new Error("Expected error")
           30|    }
       ❯ throwsError fixtures/src/throws-error.ts:268:3
       ❯ fixtures/test/error-location.test.ts:5:3

      ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

      "
    `)
  }
})
