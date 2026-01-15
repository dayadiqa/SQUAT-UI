# UI Automation Test – Setup & Run
## Prerequisites

- Node.js (LTS recommended)
- npm

### Setup Steps

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-folder>
```


### 2. Install dependencies
```bash
npm install
```


### 3. Set environment variables

Make sure the following environment variables are set:

```env
BASE_URL=https://www.saucedemo.com
SWAG_LABS_USERNAME=standard_user
SWAG_LABS_PASSWORD=secret_sauce
```


You can set them using a `.env` file or directly in your system environment.

### 4. Run Tests

- Headless
```bash
npx playwright test --grep @mifx
```

- UI
```bash
npx playwright test --ui --grep @mifx
```