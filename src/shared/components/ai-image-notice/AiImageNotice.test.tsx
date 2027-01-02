import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { AiImageNotice } from './AiImageNotice';

describe('AiImageNotice', () => {
  it.each([
    ['en-US', '/', /artificial intelligence/, /No real person is depicted/],
    ['es-MX', '/es/', /inteligencia artificial/, /No muestran a ninguna persona real/],
  ] as const)('says the images are AI-made and show no real person (%s)', (locale, path, ai, noPerson) => {
    const { container } = renderWithProviders(<AiImageNotice />, { path, locale });
    const notice = container.querySelector('.ai-image-notice');
    expect(notice).toHaveTextContent(ai);
    expect(notice).toHaveTextContent(noPerson);
  });
});
