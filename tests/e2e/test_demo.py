"""The two entry points to the Maps recording share a keyboard-accessible player."""

import pytest
from playwright.sync_api import Page, expect


@pytest.mark.parametrize(("selector", "escape"), [(".watch", True), (".device", False)])
def test_maps_dialog_plays_then_pauses_and_restores_focus(
    page: Page, selector: str, escape: bool
) -> None:
    page.goto("/")
    trigger = page.locator(selector)
    dialog = page.get_by_role("dialog")
    video = page.locator("#maps-demo video")
    expect(dialog).to_be_hidden()
    expect(video).to_have_js_property("paused", True)

    trigger.focus()
    page.keyboard.press("Enter")
    expect(dialog).to_be_visible()
    expect(video).to_be_visible()
    expect(video).to_have_js_property("controls", True)
    # Some Linux Chromium builds omit H.264. Still exercise the full dialog there.
    if video.evaluate("""el => el.canPlayType('video/mp4; codecs="avc1.42E01E"')"""):
        expect(video).to_have_js_property("paused", False)
        page.wait_for_function(
            "document.querySelector('#maps-demo video').currentTime > 0"
        )

    if escape:
        page.keyboard.press("Escape")
    else:
        dialog.get_by_role("button", name="Close video").click()
    expect(dialog).to_be_hidden()
    expect(video).to_have_js_property("paused", True)
    expect(trigger).to_be_focused()
