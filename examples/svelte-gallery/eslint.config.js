import svelte from '@anarkisti/eslint-config/svelte';

export default [...svelte(), { ignores: ['dist/', 'build/', '.svelte-kit/'] }];
