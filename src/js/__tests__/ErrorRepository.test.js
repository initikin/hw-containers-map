import ErrorRepository from '../ErrorRepository';

test('возвращает описание известной ошибки', () => {
  const repository = new ErrorRepository();
  repository.errors.set(404, 'Страница не найдена');

  expect(repository.translate(404)).toBe('Страница не найдена');
});

test('возвращает Unknown error для неизвестного кода', () => {
  const repository = new ErrorRepository();

  expect(repository.translate(500)).toBe('Unknown error');
});
