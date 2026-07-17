# SauceDemo Playwright Automation

## Project Description

This project contains UI automated tests for the SauceDemo website using Playwright and TypeScript.

The tests are organized using the Page Object Model (POM) approach.

## Tech stack

- Playwright
- TypeScript
- Page Object Model

## Covered scenarios

- Login with valid credentials
- Verify inventory page is displayed
- Add two products to cart
- Remove one product from cart
- Complete checkout process
- Verify order confirmation message
- Locked user login validation

## Run tests

Install dependencies:

```bash
npm install
npm.cmd test
npx playwright show-report
