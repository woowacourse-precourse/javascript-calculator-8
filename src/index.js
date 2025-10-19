import App from './App.js';

const app = new App();

try {
  await app.run();
} catch (error) {
  // 아무 일도 안함
}
