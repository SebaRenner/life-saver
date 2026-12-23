import { FormControl, FormGroup } from '@angular/forms';
import { passwordsMatch, passwordStrength } from './password.validators';

describe('PasswordValidators', () => {
  describe('passwordStrength', () => {
    it.each([null, ''])('should return null for empty value %j', (value) => {
      // Arrange
      const control = new FormControl<string | null>(value);

      // Act
      const result = passwordStrength(control);

      // Assert
      expect(result).toBeNull();
    });

    it('should return null if all rules are met', () => {
      // Arrange
      const control = new FormControl('Secret1!');

      // Act
      const result = passwordStrength(control);

      // Assert
      expect(result).toBeNull();
    });

    it.each([
      { rule: 'minlength', value: 'Se1!' },
      { rule: 'lowercase', value: 'SECRET1!' },
      { rule: 'uppercase', value: 'secret1!' },
      { rule: 'digit', value: 'Secret!!' },
      { rule: 'special', value: 'Secret12' },
    ])('should return only $rule error for "$value"', ({ rule, value }) => {
      // Arrange
      const control = new FormControl(value);

      // Act
      const result = passwordStrength(control);

      // Assert
      expect(result).toEqual({ [rule]: true });
    });

    it('should return all failing rules at once', () => {
      // Arrange
      const control = new FormControl('abc');

      // Act
      const result = passwordStrength(control);

      // Assert
      expect(result).toEqual({ minlength: true, uppercase: true, digit: true, special: true });
    });
  });

  describe('passwordsMatch', () => {
    const createGroup = (password: string, confirmPassword: string) =>
      new FormGroup({
        password: new FormControl(password),
        confirmPassword: new FormControl(confirmPassword),
      });

    it('should return null if passwords match', () => {
      // arrange
      const group = createGroup('Secret1!', 'Secret1!');

      // act
      const result = passwordsMatch(group);

      // assert
      expect(result).toBeNull();
    });

    it('should return passwordMismatch error if passwords differ', () => {
      // arrange
      const group = createGroup('Secret1!', 'Secret2!');

      // act
      const result = passwordsMatch(group);

      // assert
      expect(result).toEqual({ passwordMismatch: true });
    });
  });
});
