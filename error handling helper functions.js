// TODO: Create a function that validates user input

function validateUserInput(input = {}) {
  const errors = {};

  if (typeof input !== 'object' || input === null) {
    return {
      valid: false,
      errors: { input: 'Input must be an object with username, email, and password fields.' }
    };
  }

  if (!input.username || typeof input.username !== 'string' || input.username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters long.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || !emailRegex.test(input.email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!input.password || typeof input.password !== 'string' || input.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}


// TODO: Create a function that demonstrates multiple error types

// 1. Define a explicit Custom Error Class as requested for demonstration
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError"; // Sets the error name to your custom class name
  }
}

function demonstrateErrors(type) {
  try {
    switch (type.toLowerCase()) {
      case 'custom':
        // Demonstrating throwing a custom error explicitly as requested
        throw new ValidationError("This is a custom validation failure!");

      case 'reference':
        // Throws ReferenceError because the variable does not exist
        return nonExistentVariable;

      case 'type':
        // Throws TypeError because null cannot have properties
        const obj = null;
        return obj.foo;

      case 'range':
        // Throws RangeError because arrays cannot have a negative length
        return new Array(-1);

      default:
        throw new Error(`Unknown error type demonstration requested: ${type}`);
    }
  } catch (error) {
    // Logs the error details directly to the console as requested for submission
    console.error(`Caught an expected ${error.name}: ${error.message}`);
    return { name: error.name, message: error.message };
  }
}


// TODO: Create a collection of helper functions for string manipulation

const StringUtils = {
  /**
   * Capitalizes the first letter of every word in a string.
   */
  titleCase: (str) => {
    if (str == null) return '';
    const text = String(str).trim();
    if (!text) return '';
    return text.toLowerCase().replace(/(^|\s)\S/g, (L) => L.toUpperCase());
  },

  /**
   * Truncates a string to a specific length and appends an ellipsis.
   */
  truncate: (str, maxLength = 30) => {
    if (str == null) return '';
    const text = String(str);
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  },

  /**
   * Converts a string into a URL-friendly slug.
   */
  slugify: (str) => {
    if (str == null) return '';
    return String(str)
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
};

// TODO: Create helper functions for array operations
const ArrayUtils = {
  /**
   * Removes duplicate values from an array.
   */
  unique: (arr) => {
    if (!Array.isArray(arr)) return [];
    return [...new Set(arr)];
  },

  /**
   * Groups an array of objects by a specific property key.
   */
  groupBy: (arr, key) => {
    if (!Array.isArray(arr)) return {};
    return arr.reduce((accumulator, currentItem) => {
      const groupKeyValue = currentItem[key];
      if (!accumulator[groupKeyValue]) {
        accumulator[groupKeyValue] = [];
      }
      accumulator[groupKeyValue].push(currentItem);
      return accumulator;
    }, {});
  },

  /**
   * Chunks an array into smaller arrays of a specified maximum size.
   */
  chunk: (arr, size = 1) => {
    if (!Array.isArray(arr) || size < 1) return [];
    const chunked = [];
    for (let i = 0; i < arr.length; i += size) {
      chunked.push(arr.slice(i, i + size));
    }
    return chunked;
  }
};
