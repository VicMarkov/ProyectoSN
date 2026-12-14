import { describe, expect, it } from 'vitest';
import { rutValido } from './validaciones';

describe('Caso intencional de la rúbrica Parcial 2', () => {
  it('[A PROPÓSITO] considera inválido el RUT 12.345.678-5', () => {
    expect(rutValido('12.345.678-5')).toBe(false);
  });
});
