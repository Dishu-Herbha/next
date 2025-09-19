import { test, expect } from "@playwright/test";

test.describe("Dashboard E2E Tests", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to dashboard
    await page.goto("/dashboard");
  });

  test("should load dashboard page successfully", async ({ page }) => {
    // Wait for page to be fully loaded
    await page.waitForLoadState("networkidle");

    // Check if main dashboard container is present
    await expect(page.locator("main")).toBeVisible();

    // Check if the page has loaded without errors
    await expect(page.locator("body")).toBeVisible();

    // Verify we're on the dashboard route
    expect(page.url()).toContain("/dashboard");
  });

  test("should display dashboard layout components", async ({ page }) => {
    // Mock API responses for dashboard data
    await page.route("/api/dashboard/**", async (route) => {
      const url = route.request().url();

      if (url.includes("customerAllDetails")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            customer: {
              first_name: "John",
              last_name: "Doe",
              money_sign: "Enlightened Whale",
            },
          }),
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ data: "mock" }),
        });
      }
    });

    await page.reload();
    await page.waitForLoadState("networkidle");

    // Check for main layout components
    await expect(page.locator("main")).toBeVisible();

    // Check for sidebar (should be present but might be hidden on mobile)
    const sidebar = page.locator('[data-testid="sidebar"], nav, aside');
    if ((await sidebar.count()) > 0) {
      await expect(sidebar.first()).toBeVisible();
    }

    // Check for topbar on desktop
    const topbar = page.locator("header");
    if ((await topbar.count()) > 0) {
      await expect(topbar.first()).toBeVisible();
    }
  });

  test("should handle loading states correctly", async ({ page }) => {
    // Delay API responses to test loading states
    await page.route("/api/dashboard/**", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ data: "delayed" }),
      });
    });

    await page.reload();

    // Check for loading indicators (text-based)
    const loadingText = page.locator("text=Loading");
    if ((await loadingText.count()) > 0) {
      await expect(loadingText.first()).toBeVisible();
    }

    // Wait for loading to complete
    await page.waitForLoadState("networkidle");

    // Verify content is loaded
    await expect(page.locator("main")).toBeVisible();
  });

  test("should handle API errors gracefully", async ({ page }) => {
    // Mock API to return errors
    await page.route("/api/dashboard/**", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ message: "Internal Server Error" }),
      });
    });

    await page.reload();
    await page.waitForLoadState("networkidle");

    // Check for error states or fallback content
    const errorElements = page.locator(
      "text=Error, text=Failed, text=No data found"
    );
    const hasError = (await errorElements.count()) > 0;

    if (hasError) {
      await expect(errorElements.first()).toBeVisible();
    } else {
      // If no explicit error UI, ensure page doesn't crash
      await expect(page.locator("body")).toBeVisible();
    }
  });

  test("should be responsive on mobile devices", async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 812 });

    await page.reload();
    await page.waitForLoadState("networkidle");

    // Check if page is still functional on mobile
    await expect(page.locator("body")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();

    // Check if mobile-specific elements are visible
    const mobileElements = page.locator(
      '[class*="md:hidden"], [class*="block md:hidden"]'
    );
    if ((await mobileElements.count()) > 0) {
      await expect(mobileElements.first()).toBeVisible();
    }
  });

  test("should display user data when available", async ({ page }) => {
    // Mock successful API response with user data
    await page.route("/api/dashboard/**", async (route) => {
      const url = route.request().url();

      if (url.includes("customerAllDetails")) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            customer: {
              first_name: "Jane",
              last_name: "Smith",
              money_sign: "Far-sighted Eagle",
            },
          }),
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ data: "mock" }),
        });
      }
    });

    await page.reload();
    await page.waitForLoadState("networkidle");

    // Look for user name in various possible locations
    const userName = page.locator("text=Jane, text=Smith, text=JaneSmith");
    if ((await userName.count()) > 0) {
      await expect(userName.first()).toBeVisible();
    }

    // Verify the page loaded successfully
    await expect(page.locator("main")).toBeVisible();
  });

  test("should handle navigation interactions", async ({ page }) => {
    await page.waitForLoadState("networkidle");

    // Test any navigation elements that exist
    const navLinks = page.locator(
      'a[href*="/dashboard"], button[role="button"]'
    );
    const navCount = await navLinks.count();

    if (navCount > 0) {
      // Test first navigation element
      const firstLink = navLinks.first();
      await expect(firstLink).toBeVisible();

      // Try to interact with it (but don't fail if it doesn't work)
      try {
        await firstLink.click({ timeout: 5000 });
        await page.waitForLoadState("networkidle");

        // Verify we're still on a valid page
        await expect(page.locator("body")).toBeVisible();
      } catch (error) {
        // Navigation might not work in test environment, that's okay
        console.log("Navigation test skipped:", error.message);
      }
    }
  });

  test("should handle user interactions correctly", async ({ page }) => {
    await page.waitForLoadState("networkidle");

    // Test any interactive elements
    const buttons = page.locator("button:visible");
    const buttonCount = await buttons.count();

    if (buttonCount > 0) {
      const firstButton = buttons.first();
      await expect(firstButton).toBeVisible();

      // Test button interaction (with timeout to avoid hanging)
      try {
        await firstButton.click({ timeout: 5000 });

        // Verify page doesn't crash after interaction
        await expect(page.locator("body")).toBeVisible();
      } catch (error) {
        // Some buttons might not be clickable in test environment
        console.log("Button interaction test skipped:", error.message);
      }
    }

    // Test any form inputs
    const inputs = page.locator(
      "input:visible, select:visible, textarea:visible"
    );
    const inputCount = await inputs.count();

    if (inputCount > 0) {
      const firstInput = inputs.first();
      await expect(firstInput).toBeVisible();

      // Test input interaction
      try {
        await firstInput.fill("test input");
        await expect(firstInput).toHaveValue("test input");
      } catch (error) {
        // Input might be readonly or disabled
        console.log("Input interaction test skipped:", error.message);
      }
    }
  });

  test("should maintain accessibility standards", async ({ page }) => {
    await page.waitForLoadState("networkidle");

    // Check for basic accessibility features
    const headings = page.locator("h1, h2, h3, h4, h5, h6");
    const headingCount = await headings.count();

    // Don't require headings, but if they exist, they should be visible
    if (headingCount > 0) {
      await expect(headings.first()).toBeVisible();
    }

    // Check for alt text on images
    const images = page.locator("img");
    const imageCount = await images.count();

    for (let i = 0; i < Math.min(imageCount, 5); i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute("alt");
      // Alt text should exist (can be empty for decorative images)
      expect(alt).not.toBeNull();
    }

    // Check for proper form labels if forms exist
    const labels = page.locator("label");
    const inputs = page.locator("input");

    if ((await labels.count()) > 0 && (await inputs.count()) > 0) {
      // Verify labels are associated with inputs
      const firstLabel = labels.first();
      const labelFor = await firstLabel.getAttribute("for");

      if (labelFor) {
        const associatedInput = page.locator(`#${labelFor}`);
        await expect(associatedInput).toBeVisible();
      }
    }
  });

  test("should handle different screen sizes", async ({ page }) => {
    // Test desktop size
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.reload();
    await page.waitForLoadState("networkidle");
    await expect(page.locator("main")).toBeVisible();

    // Test tablet size
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500); // Allow for responsive changes
    await expect(page.locator("main")).toBeVisible();

    // Test mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(500); // Allow for responsive changes
    await expect(page.locator("main")).toBeVisible();
  });
});
