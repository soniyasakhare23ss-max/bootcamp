const { test, expect } = require('@playwright/test');

test.describe('Todo App', () => {
  const todos = [
    'complete training',
    'do hands on',
    'apply concepts in current project',
    'get pr reviewed',
  ];

  test('add todos and mark one completed', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');

    const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
    for (const todo of todos) {
      await newTodo.fill(todo);
      await newTodo.press('Enter');
    }

    const items = page.getByTestId('todo-item');
    await expect(items).toHaveCount(todos.length);
    await expect(items.first()).toHaveText('complete training');

    await items
      .filter({ hasText: 'complete training' })
      .getByLabel('Toggle Todo')
      .check();

    await expect(
      items.filter({ hasText: 'complete training' })
    ).toHaveClass(/completed/);
  });
});
