Parameters, props or flags, one per row: name and type on the left, description on the right.

**Consumer provides:** `items` (`{name, type?, description, required?, default?}`).

- `required` prints REQUIRED under the description. Otherwise `default` prints DEFAULT with its value.
- List required parameters first, followed by the most commonly used optional ones.

Don't: repeat the type in the description.
