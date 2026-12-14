"""Typography and motion in the portfolio introduction."""

import re

import pytest
from playwright.sync_api import Page, expect


def test_headline_reads_as_one_sentence(page: Page) -> None:
    page.goto("/")
    heading = page.get_by_role("heading", level=1)
    expect(heading).to_have_accessible_name("iOS test automation.")
    expect(heading.locator("em")).to_have_text("automation.")


def test_headline_pairs_serif_type_with_italic_emphasis(page: Page) -> None:
    page.goto("/")
    heading = page.get_by_role("heading", level=1)
    expect(heading).to_have_css("font-family", re.compile("Georgia"))
    expect(heading.locator("em")).to_have_css("font-style", "italic")


def test_watch_link_rounds_off_on_hover_without_changing_size(page: Page) -> None:
    page.goto("/")
    page.evaluate("document.fonts.ready")
    link = page.get_by_role("link", name="Watch Maps tests")
    expect(link).to_have_css("font-variation-settings", re.compile(r'"ROND" 50\b'))
    before = link.bounding_box()

    link.hover()

    expect(link).to_have_css("font-variation-settings", re.compile(r'"ROND" 100\b'))
    after = link.bounding_box()
    assert before and after
    assert abs(after["width"] - before["width"]) < 0.5
    assert abs(after["height"] - before["height"]) < 0.5


@pytest.mark.browser_context_args(reduced_motion="reduce")
def test_reduced_motion_keeps_the_device_still(page: Page) -> None:
    page.goto("/")
    device = page.locator(".device")
    before = device.evaluate("el => getComputedStyle(el).transform")
    device.hover()
    expect(device).to_have_css("transform", before)
    assert device.evaluate("el => el.getAnimations().length") == 0
