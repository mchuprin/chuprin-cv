import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('skip once, switch languages and reload without replaying the intro', async ({ page }) => {
    await page.goto('ru/')
    const skip = page.getByRole('button', { name: 'Пропустить загрузку' })
    await expect(skip).toBeFocused()
    await expect(page.getByRole('main')).toBeHidden()
    await skip.press('Space')
    await expect(page.getByRole('textbox', { name: 'Команда терминала' })).toBeFocused()
    await page.getByRole('button', { name: 'EN', exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('textbox', { name: 'Terminal command' })).toBeVisible({
        timeout: 2000
    })
    await page.reload()
    await expect(page.getByRole('textbox')).toBeVisible({ timeout: 2000 })
    await expect(page.getByRole('button', { name: 'Skip intro' })).toHaveCount(0)
})

test('normal intro finishes and does not replay on reload', async ({ page }) => {
    await page.goto('en/')
    await expect(page.getByRole('button', { name: 'Skip intro' })).toBeVisible()
    await expect(page.getByRole('textbox')).toBeFocused({ timeout: 10000 })
    await page.reload()
    await expect(page.getByRole('textbox')).toBeVisible({ timeout: 2000 })
})

test('changing motion preference ends the intro without restarting it', async ({ page }) => {
    await page.goto('en/')
    const skip = page.getByRole('button', { name: 'Skip intro' })
    await expect(skip).toBeVisible()
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await expect(page.getByRole('textbox')).toBeVisible({ timeout: 2000 })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.reload()
    await expect(page.getByRole('textbox')).toBeVisible({ timeout: 2000 })
    await expect(skip).toHaveCount(0)
})

test.describe('reduced motion', () => {
    test.use({ contextOptions: { reducedMotion: 'reduce' } })

    test('commands, history, completion and active section', async ({ page }) => {
        await page.goto('en/')
        const input = page.getByRole('textbox', { name: 'Terminal command' })
        await expect(input).toBeFocused({ timeout: 2000 })
        const main = page.getByRole('main')
        const prompts = main.locator('.prompt')
        await expect(prompts).toHaveCount(2)
        for (const command of ['   ', 'whoami', 'foo', 'whoami']) {
            await input.fill(command)
            await input.press('Enter')
        }
        await expect(prompts).toHaveCount(5)
        await expect(main).toContainText('command not found: foo')
        await input.fill('proj')
        await input.press('ArrowDown')
        await input.press('ArrowUp')
        await expect(input).toHaveValue('whoami')
        await input.press('ArrowDown')
        await input.press('Tab')
        await expect(input).toHaveValue('projects')
        await input.press('Enter')
        await expect(page.getByRole('button', { name: 'PROJECTS' })).toHaveAttribute(
            'aria-current',
            'true'
        )
        await expect(main).toContainText('directories')
        expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
        await expect(main.locator('div').first().locator('div').first()).toHaveCSS(
            'scroll-behavior',
            'auto'
        )
    })

    test('palette filters, executes and restores focus', async ({ page }) => {
        await page.goto('en/')
        const terminal = page.getByRole('textbox', { name: 'Terminal command' })
        await terminal.press('Control+k')
        const dialog = page.getByRole('dialog')
        const search = dialog.getByRole('textbox', { name: 'Search commands' })
        await expect(search).toBeFocused()
        await search.fill('ski')
        await expect(dialog.getByRole('button')).toHaveCount(1)
        await search.press('Enter')
        await expect(terminal).toBeFocused()
        await expect(page.getByRole('button', { name: 'SKILLS' })).toHaveAttribute(
            'aria-current',
            'true'
        )
        await terminal.press('Control+k')
        await expect(search).toHaveValue('')
        await search.press('ArrowDown')
        await search.press('Enter')
        await expect(page.getByRole('main')).toContainText('directories')
        await terminal.press('Control+k')
        await search.fill('sudo')
        await dialog.getByRole('button', { name: /contact/ }).click()
        await expect(page.getByRole('main').locator('a[download]')).toBeVisible()
        await terminal.press('Control+k')
        await search.press('Escape')
        await expect(terminal).toBeFocused()
    })

    for (const locale of ['ru', 'en']) {
        test(`downloads the correct ${locale} PDF from both locations`, async ({ page }) => {
            await page.goto(locale + '/')
            await page.getByRole('button', { name: 'CONTACT' }).click()
            const filename = locale === 'ru' ? 'Maksim_Chuprin_CV_ru.pdf' : 'Maksim_Chuprin_CV.pdf'
            const expected = await readFile('public/cv/' + filename)
            for (const area of ['aside', 'main']) {
                const pending = page.waitForEvent('download')
                await page.locator(area + ' a[download]').click()
                const download = await pending
                expect(download.suggestedFilename()).toBe(
                    locale === 'ru' ? 'Максим_Чуприн_CV.pdf' : filename
                )
                expect((await readFile(await download.path())).equals(expected)).toBe(true)
            }
        })
    }

    test('mobile navigation replaces content without terminal or palette', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await page.goto('ru/')
        const nav = page.getByRole('navigation')
        const projects = nav.getByRole('button', { name: 'PROJECTS' })
        await projects.click()
        await expect(projects).toHaveAttribute('aria-current', 'true')
        await expect(page.getByRole('main')).toContainText('directories')
        await nav.getByRole('button', { name: 'CONTACT' }).click()
        await expect(projects).not.toHaveAttribute('aria-current', 'true')
        await expect(page.getByRole('main').locator('a[download]')).toBeVisible()
        await expect(page.getByRole('main')).not.toContainText('directories')
        await expect(page.getByRole('textbox')).toHaveCount(0)
        await page.keyboard.press('Control+k')
        await expect(page.getByRole('dialog')).toHaveCount(0)
    })
})
