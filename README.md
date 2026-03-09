# prettier-yaml-sort

A [Prettier](https://prettier.io/) plugin to alphabetically sort YAML keys.

## Installation

```bash
npm install --save-dev prettier-yaml-sort
```

## Usage

Add `prettier-yaml-sort` to your Prettier configuration:

```json
{
  "plugins": ["prettier-yaml-sort"]
}
```

Now, when you run Prettier, your YAML files will have their mapping keys sorted alphabetically.

### Example

**Before:**

```yaml
z: 1
a: 2
m: 3
```

**After:**

```yaml
a: 2
m: 3
z: 1
```

## License

MIT
