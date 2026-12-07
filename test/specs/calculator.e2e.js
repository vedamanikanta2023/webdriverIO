import { expect } from '@wdio/globals'

const calculatorButton = (id) =>
    $(`id=com.miui.calculator:id/${id}`)

describe('Calculator', () => {

    it('adds 2 and 3 to display 5', async () => {

        await calculatorButton('btn_c_s').click()
        await calculatorButton('btn_2_s').click()
        await calculatorButton('btn_plus_s').click()
        await calculatorButton('btn_3_s').click()
        await calculatorButton('btn_equal_s').click()

        const expressions = await $$(
            'id=com.miui.calculator:id/expression'
        )

        for (const element of expressions) {
            console.log('Text:', await element.getText())
        }

        // Verify the result using the correct matching element
        await expect(expressions[0]).toHaveText('5')

    })
})