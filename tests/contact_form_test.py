"""Contact regression checks. Run with python3 tests/contact_form_test.py."""
import asyncio
import unittest
from playwright.async_api import async_playwright

class ContactFormTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.playwright = await async_playwright().start()
        self.browser = await self.playwright.chromium.launch(headless=True)
        self.page = await self.browser.new_page(viewport={"width": 1280, "height": 1800})
        self.requests = []
        self.page.on('request', lambda request: self.requests.append(request.url))

    async def asyncTearDown(self):
        await self.browser.close()
        await self.playwright.stop()

    async def submit(self, response=None):
        if response:
            status, body = response
            await self.page.route('https://api.web3forms.com/submit', lambda route: route.fulfill(status=status, content_type='application/json', body=body))
        await self.page.goto('http://localhost:8080', wait_until='domcontentloaded')
        await self.page.wait_for_timeout(1000)
        if response:
            await self.page.locator('[name=access_key]').evaluate('(input) => input.value = "test-only-key"')
        await self.page.locator('#fullname').fill('Contact QA Test')
        await self.page.locator('#emailaddr').fill('qa@example.com')
        await self.page.locator('#phonenum').fill('0710000000')
        await self.page.locator('#service').select_option('website')
        await self.page.locator('#brief').fill('Preserve this brief on failure.')
        await self.page.locator('#prdlabs-contact-form').evaluate('(form) => form.requestSubmit()')
        await self.page.wait_for_timeout(4800)

    async def assert_preserved(self):
        self.assertEqual(await self.page.locator('#brief').input_value(), 'Preserve this brief on failure.')
        self.assertFalse(await self.page.locator('.submit-btn').is_disabled())
        self.assertNotIn('MESSAGE SENT', await self.page.locator('.submit-btn').inner_text())
        self.assertTrue(await self.page.locator('[role=alert]').is_visible())

    async def test_missing_key_blocks_request_and_preserves_brief(self):
        await self.submit()
        await self.assert_preserved()
        self.assertNotIn('https://api.web3forms.com/submit', self.requests)

    async def test_rejected_request_preserves_brief(self):
        await self.submit((400, '{"success":false,"message":"Invalid access key"}'))
        await self.assert_preserved()

    async def test_http_200_without_acceptance_does_not_claim_success(self):
        await self.submit((200, '{"success":false,"message":"Not accepted"}'))
        await self.assert_preserved()

    async def test_confirmed_acceptance_displays_success(self):
        await self.submit((200, '{"success":true}'))
        self.assertTrue(await self.page.locator('.hud-feedback-success').is_visible())

if __name__ == '__main__':
    unittest.main()
