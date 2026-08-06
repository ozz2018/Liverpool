```sh
Readme.md
```

cat << 'EOF' > README.md
# Liverpool E2E Playwright Automation Framework

![CI Pipeline](https://github.com/TU_USUARIO/TU_REPOSITO/actions/workflows/test.yml/badge.svg)

Automated test suite for Liverpool's e-commerce flow, featuring **UI Automation, Network Interception Layer, Performance, Visual Regression, Accessibility, and Data-Driven Tests**.

## Prerequisites
- **Node.js**: v18 or higher
- **npm**: v9 or higher

## Setup Instructions
```bash
# Clone repository
git clone [https://github.com/TU_USUARIO/TU_REPOSITORIO.git](https://github.com/TU_USUARIO/TU_REPOSITORIO.git)
cd TU_REPOSITORIO

# Install dependencies
npm install
npm init playwright@latest 

# Install Playwright browsers
npx playwright install chromium

npx playwright test --headed --project="Google Chrome"    
npx playwright install --with-deps   
npm install -D @playwright/test

Other instructions that might help are:
npm install -D @axe-core/playwright  
npx playwright test tests/search-e2e.spec.js
npx playwright test tests/search-e2e.spec.js --headed

npx playwright show-report
npx playwright clear-cache
npx playwright test tests/search-e2e.spec.js --ignore-snapshots