install:
	@npm install

dev:
	@npm run dev

build:
	@npm run build

start:
	@npm start

lint:
	@npm run lint

test:
	@npm run test

docker-build:
	@docker build -t nextjs-app .

docker-run:
	@docker run -p 3000:3000 nextjs-app

# Playwright Tests
e2e:
	@npx playwright test

e2e-headed:
	@npx playwright test --headed

e2e-debug:
	@npx playwright test --debug
