export interface Framework {
    name: string;
    displayName: string;
    path: string;
    color: string;
}

export const frameworks: Framework[] = [
    { name: 'astro', displayName: 'Astro', path: import.meta.env.BASE_URL, color: '#FF5D01' },
    { name: 'react', displayName: 'React', path: import.meta.env.BASE_URL + '/react', color: '#61DAFB' },
    { name: 'vuejs', displayName: 'Vue', path: import.meta.env.BASE_URL + '/vue', color: '#4FC08D' },
    { name: 'svelte', displayName: 'Svelte', path: import.meta.env.BASE_URL + '/svelte', color: '#FF3E00' },
    { name: 'solidjs', displayName: 'Solid', path: import.meta.env.BASE_URL + '/solid', color: '#2C4F7C' },
];
